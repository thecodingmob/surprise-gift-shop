// Shared forgot-password actions for card, vendor and admin accounts.
// All three use the same Supabase Auth users, so one reset flow serves
// every login. Responses never reveal whether an email has an account.
const {
  send, rateLimited, currentUser, requestPasswordReset,
  exchangeRecoveryToken, resetPasswordWithToken,
  RESET_GENERIC_MESSAGE, cleanText
} = require("./_lib");

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Returns true when the action was a password-reset action and has
// been answered, false when the caller should keep routing.
async function handlePasswordReset(body, req, res) {
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";

  if (body.action === "request-reset") {
    const email = cleanText(body.email, 160).toLowerCase();
    if (!EMAIL_RE.test(email)) {
      send(res, 400, { error: "Enter a valid email address." });
      return true;
    }
    if (rateLimited("reset-email:" + email, 3, 15 * 60 * 1000) ||
        rateLimited("reset-ip:" + ip, 20, 15 * 60 * 1000)) {
      send(res, 429, { error: "Too many reset requests. Please wait a few minutes and try again." });
      return true;
    }
    try {
      await requestPasswordReset(email, body.captchaToken);
    } catch (e) {
      // Deliberately swallowed: unknown email, unconfirmed account and
      // Supabase-side refusals must look identical to the caller.
      // If no email ever arrives, the redirect URL allowlist in
      // Supabase Auth settings is the first thing to check (README).
    }
    send(res, 200, { ok: true, message: RESET_GENERIC_MESSAGE });
    return true;
  }

  if (body.action === "reset-password") {
    if (rateLimited("reset-submit-ip:" + ip, 20, 15 * 60 * 1000)) {
      send(res, 429, { error: "Too many attempts. Please wait a few minutes and try again." });
      return true;
    }
    const password = String(body.password || "");
    if (password.length < 8) {
      send(res, 400, { error: "Password must be at least 8 characters." });
      return true;
    }
    if (body.confirmPassword !== undefined && String(body.confirmPassword) !== password) {
      send(res, 400, { error: "The two passwords do not match." });
      return true;
    }
    let accessToken = cleanText(body.accessToken, 4000);
    try {
      if (!accessToken) {
        const session = await exchangeRecoveryToken(body);
        accessToken = session && session.access_token ? session.access_token : "";
      }
      if (!accessToken) throw Object.assign(new Error("missing"), { status: 401 });
      // Verify the recovery token belongs to a real user before
      // changing anything, then update that user's password.
      const user = await currentUser(
        { headers: { authorization: "Bearer " + accessToken } },
        { light: true }
      );
      if (!user) throw Object.assign(new Error("expired"), { status: 401 });
      await resetPasswordWithToken(accessToken, password);
      send(res, 200, {
        ok: true,
        email: user.email,
        role: user.role,
        message: "Password updated. Log in with your new password."
      });
    } catch (e) {
      send(res, 401, {
        error: "This reset link has expired or was already used. Request a new one below.",
        code: "reset_expired"
      });
    }
    return true;
  }

  return false;
}

module.exports = { handlePasswordReset };
