// Surprise!! free card sender accounts.
// A sender account is a plain Supabase Auth user tagged in
// user_metadata (account_type: "sender", full_name). No vendor shop
// and no profiles row is created, so no database migration is needed
// (profiles.role only allows admin/vendor). Existing vendor and admin
// accounts can also log in here and send cards.
const {
  ADMIN_EMAILS, configured, send, readBody, rateLimited, currentUser,
  authRequest, sessionFields, refreshSession, revokeSession, cleanText, captchaMeta
} = require("./_lib");
const { handlePasswordReset } = require("./_password-reset");

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function publicUser(user) {
  return { email: user.email, name: user.name || "", role: user.role, vendorId: user.vendorId || null };
}

function validate(body, needName) {
  const email = cleanText(body.email, 160).toLowerCase();
  const password = String(body.password || "");
  const name = cleanText(body.name, 60);
  if (needName && !name) return { error: "Add your name so your person knows who sent the card." };
  if (!EMAIL_RE.test(email)) return { error: "Enter a valid email address." };
  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  return { email, password, name };
}

module.exports = async (req, res) => {
  if (!configured()) return send(res, 503, { error: "Free card accounts are not configured yet." });
  try {
    if (req.method === "GET") {
      const user = await currentUser(req, { light: true });
      if (!user) return send(res, 401, { error: "Please log in again.", code: "signup_required" });
      return send(res, 200, { user: publicUser(user) });
    }
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed." });

    const body = readBody(req);
    const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
    const emailKey = cleanText(body.email, 160).toLowerCase();
    // Per-email limit stops password guessing; the shared-IP cap is
    // high so a school/office NAT full of real signups is not blocked.
    if (body.action === "refresh") {
      if (rateLimited("card-refresh:" + ip, 120, 10 * 60 * 1000)) {
        return send(res, 429, { error: "Too many attempts. Please wait a few minutes and try again." });
      }
      try {
        const session = await refreshSession(body.refreshToken);
        const user = await currentUser({ headers: { authorization: "Bearer " + session.access_token } });
        if (!user) return send(res, 401, { error: "Please log in again.", code: "signup_required" });
        return send(res, 200, Object.assign(sessionFields(session), { user: publicUser(user) }));
      } catch (e) {
        return send(res, 401, { error: "Please log in again.", code: "signup_required" });
      }
    }
    if (body.action === "update-name") {
      const user = await currentUser(req, { light: true });
      if (!user) return send(res, 401, { error: "Please log in again.", code: "signup_required" });
      const name = cleanText(body.name, 60);
      if (!name) return send(res, 400, { error: "Add your name." });
      // Signing name lives on the account, so it prefills the same
      // on every device the sender logs in on.
      await authRequest("/auth/v1/admin/users/" + encodeURIComponent(user.id),
        { user_metadata: { full_name: name } }, null, "PUT");
      return send(res, 200, { ok: true, name });
    }
    if (body.action === "logout") {
      const header = req.headers.authorization || "";
      await revokeSession(header.replace(/^Bearer\s+/i, ""));
      return send(res, 200, { ok: true });
    }
    if (await handlePasswordReset(body, req, res)) return;
    if (rateLimited("card-auth:" + ip + ":" + emailKey, 20, 10 * 60 * 1000) ||
        rateLimited("card-auth-ip:" + ip, 300, 10 * 60 * 1000)) {
      return send(res, 429, { error: "Too many attempts. Please wait a few minutes and try again." });
    }

    if (body.action === "sender-signup") {
      const v = validate(body, true);
      if (v.error) return send(res, 400, { error: v.error });
      if (ADMIN_EMAILS.indexOf(v.email) !== -1) {
        return send(res, 403, { error: "That email belongs to the admin account. Switch to Log in and use your existing password." });
      }
      const created = await authRequest("/auth/v1/signup", Object.assign({
        email: v.email,
        password: v.password,
        data: { account_type: "sender", full_name: v.name }
      }, captchaMeta(body)));
      const authUser = created.user || created;
      if (!authUser || !authUser.id) throw new Error("Signup failed. Please try again.");
      // Supabase returns an obfuscated user with no identities when the
      // email is already registered (confirm-email on). Guide to login.
      if (Array.isArray(authUser.identities) && authUser.identities.length === 0) {
        return send(res, 409, { error: "That email already has an account. Switch to Log in instead." });
      }
      if (created.access_token) {
        return send(res, 200, Object.assign(sessionFields(created), {
          user: { email: v.email, name: v.name, role: "sender", vendorId: null },
          message: "Free account ready. You can send your card now."
        }));
      }
      return send(res, 200, {
        user: { email: v.email, name: v.name, role: "sender", vendorId: null },
        message: "Account created. Check your email to confirm it, then log in to send your card."
      });
    }

    if (body.action === "sender-login") {
      const v = validate(body, false);
      if (v.error) return send(res, 400, { error: v.error });
      const session = await authRequest("/auth/v1/token?grant_type=password", Object.assign({ email: v.email, password: v.password }, captchaMeta(body)));
      const user = await currentUser({ headers: { authorization: "Bearer " + session.access_token } });
      if (!user) return send(res, 401, { error: "Login failed. Please try again." });
      return send(res, 200, Object.assign(sessionFields(session), { user: publicUser(user) }));
    }

    return send(res, 400, { error: "Unknown action." });
  } catch (err) {
    const msg = String(err.message || "");
    if (/already registered|already exists/i.test(msg)) {
      return send(res, 409, { error: "That email already has an account. Switch to Log in instead." });
    }
    if (/invalid login credentials/i.test(msg)) {
      return send(res, 401, { error: "Email or password is not correct. Try again, or create a free account." });
    }
    return send(res, 400, { error: msg || "Authentication failed." });
  }
};
module.exports._test = { validate, publicUser };
