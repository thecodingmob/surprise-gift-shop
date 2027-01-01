const {
  ADMIN_EMAILS, configured, send, readBody, rateLimited, supa,
  currentUser, authRequest, sessionFields, refreshSession, revokeSession,
  cleanText, cleanWhatsapp, slugify, mapVendor, mapProduct, mapCombo, captchaMeta
} = require("./_lib");
const { handlePasswordReset } = require("./_password-reset");

async function dashboardDb(user) {
  if (user.role === "admin") {
    const [vendors, products, combos] = await Promise.all([
      supa("/rest/v1/vendors?select=*&order=created_at.asc"),
      supa("/rest/v1/products?select=*&order=created_at.asc"),
      supa("/rest/v1/combos?select=*&order=created_at.asc")
    ]);
    const slim = (row) => { if (row.imageUrl) row.image = ""; return row; };
  return { vendors: vendors.map(mapVendor), products: products.map(mapProduct).map(slim), combos: combos.map(mapCombo).map(slim) };
  }
  if (!user.vendorId) return { vendors: [], products: [], combos: [] };
  const filter = "vendor_id=eq." + encodeURIComponent(user.vendorId);
  const [vendors, products, combos] = await Promise.all([
    supa("/rest/v1/vendors?id=eq." + encodeURIComponent(user.vendorId) + "&select=*"),
    supa("/rest/v1/products?" + filter + "&select=*&order=created_at.asc"),
    supa("/rest/v1/combos?" + filter + "&select=*&order=created_at.asc")
  ]);
  const slim = (row) => { if (row.imageUrl) row.image = ""; return row; };
  return { vendors: vendors.map(mapVendor), products: products.map(mapProduct).map(slim), combos: combos.map(mapCombo).map(slim) };
}

module.exports = async (req, res) => {
  if (!configured()) return send(res, 503, { error: "Live accounts are not configured yet." });
  try {
    if (req.method === "GET") {
      const user = await currentUser(req);
      if (!user) return send(res, 401, { error: "Please log in again." });
      return send(res, 200, {
        user: { email: user.email, role: user.role, vendorId: user.vendorId },
        db: await dashboardDb(user)
      });
    }
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed." });

    const body = readBody(req);
    const ip0 = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
    if (body.action === "refresh") {
      if (rateLimited("dash-refresh:" + ip0, 120, 10 * 60 * 1000)) {
        return send(res, 429, { error: "Too many attempts. Please wait a few minutes and try again." });
      }
      try {
        const session = await refreshSession(body.refreshToken);
        const user = await currentUser({ headers: { authorization: "Bearer " + session.access_token } });
        if (!user) return send(res, 401, { error: "Please log in again." });
        if (body.context === "admin" && user.role !== "admin") {
          return send(res, 403, { error: "This account is not an admin. Vendors log in at usesurprise.cv/dashboard.html." });
        }
        if (body.context === "vendor" && user.role === "admin") {
          return send(res, 403, { error: "Admin accounts sign in at usesurprise.cv/admin, not the vendor dashboard." });
        }
        if (body.context === "vendor" && user.role === "sender") {
          return send(res, 403, { error: "This is a free card account, not a vendor shop." });
        }
        return send(res, 200, Object.assign(sessionFields(session), {
          user: { email: user.email, role: user.role, vendorId: user.vendorId }
        }));
      } catch (e) {
        return send(res, 401, { error: "Please log in again." });
      }
    }
    if (body.action === "logout") {
      const header = req.headers.authorization || "";
      await revokeSession(header.replace(/^Bearer\s+/i, ""));
      return send(res, 200, { ok: true });
    }
    if (await handlePasswordReset(body, req, res)) return;
    const email = cleanText(body.email, 160).toLowerCase();
    const password = String(body.password || "");
    const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
    if (rateLimited(ip + ":" + email, 12, 10 * 60 * 1000)) {
      return send(res, 429, { error: "Too many attempts. Please wait a few minutes and try again." });
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return send(res, 400, { error: "Enter a valid email address." });
    if (password.length < 8) return send(res, 400, { error: "Password must be at least 8 characters." });

    if (body.action === "login" || body.action === "admin-login") {
      const session = await authRequest("/auth/v1/token?grant_type=password", Object.assign({ email, password }, captchaMeta(body)));
      const user = await currentUser({ headers: { authorization: "Bearer " + session.access_token } });
      if (!user) return send(res, 401, { error: "Login failed. Please try again." });
      if (body.action === "admin-login" && user.role !== "admin") {
        return send(res, 403, { error: "This account is not an admin. Vendors log in at usesurprise.cv/dashboard.html." });
      }
      if (body.action === "login" && user.role === "admin") {
        return send(res, 403, { error: "Admin accounts sign in at usesurprise.cv/admin, not the vendor dashboard." });
      }
      if (body.action === "login" && user.role === "sender") {
        return send(res, 403, { error: "This is a free card account, not a vendor shop. Use it on the card pages, or sign up as a vendor with a different email." });
      }
      return send(res, 200, Object.assign(sessionFields(session), {
        user: { email: user.email, role: user.role, vendorId: user.vendorId }
      }));
    }

    if (body.action === "admin-signup") {
      // Locked: only pre-approved ADMIN_EMAILS may create an admin account.
      // Reject before contacting Supabase Auth so no account is created.
      if (ADMIN_EMAILS.indexOf(email) === -1) {
        return send(res, 403, { error: "Admin sign up is locked. This email is not approved for admin access. Vendors sign up at usesurprise.cv/dashboard.html." });
      }
      const createdAdmin = await authRequest("/auth/v1/signup", Object.assign({ email, password }, captchaMeta(body)));
      const adminUser = createdAdmin.user || createdAdmin;
      if (!adminUser || !adminUser.id) throw new Error("Signup failed. Please try again.");
      await supa("/rest/v1/profiles", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=representation" },
        body: { id: adminUser.id, email, role: "admin", vendor_id: null }
      });
      if (createdAdmin.access_token) {
        return send(res, 200, Object.assign(sessionFields(createdAdmin), {
          user: { email, role: "admin", vendorId: null },
          message: "Admin account ready. You can approve vendors and edit every shop."
        }));
      }
      return send(res, 200, {
        user: { email, role: "admin", vendorId: null },
        message: "Admin account created. Check your email to confirm it, then sign in at usesurprise.cv/admin."
      });
    }

    if (body.action === "signup") {
      const isAdminEmail = ADMIN_EMAILS.indexOf(email) !== -1;
      const businessName = cleanText(body.businessName, 80);
      const location = cleanText(body.location, 80);
      const whatsapp = cleanWhatsapp(body.whatsapp);

      if (isAdminEmail) {
        return send(res, 403, { error: "Admin accounts are created and used at usesurprise.cv/admin, not the vendor dashboard." });
      }

      if (!businessName || !location || whatsapp.replace(/\D/g, "").length < 10) {
        return send(res, 400, { error: "Business name, location and a valid WhatsApp number are required." });
      }

      // Claim check BEFORE creating the auth account, so a wrong email
      // cannot take over an existing unowned shop or leave an orphan login.
      // A shop is claimable only when an admin pre-set its owner_email to
      // this exact email and it has no owner yet.
      const slugWanted = slugify(businessName);
      const byEmail = await supa("/rest/v1/vendors?owner_email=eq." + encodeURIComponent(email) + "&owner_id=is.null&select=*");
      let claimVendor = Array.isArray(byEmail) && byEmail.length === 1 ? byEmail[0] : null;
      const bySlug = await supa("/rest/v1/vendors?slug=eq." + encodeURIComponent(slugWanted) + "&select=*");
      const slugVendor = Array.isArray(bySlug) && bySlug[0] ? bySlug[0] : null;
      if (!claimVendor && slugVendor && !slugVendor.owner_id &&
          String(slugVendor.owner_email || "").toLowerCase() === email) {
        claimVendor = slugVendor;
      }
      if (!claimVendor && slugVendor && !slugVendor.owner_id && slugVendor.status === "approved") {
        return send(res, 409, {
          error: "That shop already exists on Surprise!!. To claim it, sign up with the exact email the admin set for the shop owner, or contact the admin on WhatsApp."
        });
      }

      const created = await authRequest("/auth/v1/signup", Object.assign({ email, password }, captchaMeta(body)));
      const authUser = created.user || created;
      if (!authUser || !authUser.id) throw new Error("Signup failed. Please try again.");

      // Claim: attach to the existing shop, keep its status and catalogue.
      if (claimVendor) {
        const patch = { owner_id: authUser.id, owner_email: email };
        if (location && !claimVendor.location) patch.location = location;
        if (whatsapp && (!claimVendor.whatsapp || claimVendor.whatsapp === "2349159464796")) patch.whatsapp = whatsapp;
        const delivery = cleanText(body.deliveryAreas, 120);
        if (delivery && !claimVendor.delivery_areas) patch.delivery_areas = delivery;
        await supa("/rest/v1/vendors?id=eq." + encodeURIComponent(claimVendor.id), { method: "PATCH", body: patch });
        await supa("/rest/v1/profiles", {
          method: "POST",
          headers: { Prefer: "resolution=merge-duplicates,return=representation" },
          body: { id: authUser.id, email, role: "vendor", vendor_id: claimVendor.id }
        });
        const claimMsg = claimVendor.status === "approved"
          ? "Welcome! " + claimVendor.name + " is now linked to your account and stays approved. Add your prices, location and delivery areas in My shop."
          : "Welcome! " + claimVendor.name + " is now linked to your account. It stays " + claimVendor.status + " until an admin approves it.";
        if (created.access_token) {
          return send(res, 200, Object.assign(sessionFields(created), {
            user: { email, role: "vendor", vendorId: claimVendor.id },
            message: claimMsg
          }));
        }
        return send(res, 200, {
          user: { email, role: "vendor", vendorId: claimVendor.id },
          message: "Account created and shop linked. Check your email to confirm it, then log in."
        });
      }

      let slug = slugWanted;
      if (slugVendor) slug += "-" + Math.random().toString(36).slice(2, 6);
      const vendorRows = await supa("/rest/v1/vendors", {
        method: "POST",
        body: {
          slug, name: businessName, location, whatsapp,
          delivery_areas: cleanText(body.deliveryAreas, 120),
          tagline: cleanText(body.tagline, 90),
          description: cleanText(body.description, 300),
          status: "pending", owner_id: authUser.id, owner_email: email
        }
      });
      const vendor = vendorRows[0];
      await supa("/rest/v1/profiles", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=representation" },
        body: { id: authUser.id, email, role: "vendor", vendor_id: vendor.id }
      });
      if (created.access_token) {
        return send(res, 200, Object.assign(sessionFields(created), {
          user: { email, role: "vendor", vendorId: vendor.id },
          message: "Shop created and pending admin approval."
        }));
      }
      return send(res, 200, {
        user: { email, role: "vendor", vendorId: vendor.id },
        message: "Account created. Check your email to confirm it, then log in. Your shop stays pending until an admin approves it."
      });
    }

    return send(res, 400, { error: "Unknown action." });
  } catch (err) {
    return send(res, 400, { error: err.message || "Authentication failed." });
  }
};
