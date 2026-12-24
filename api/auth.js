const {
  SUPABASE_URL, SERVICE_KEY, ADMIN_EMAILS, configured, send, readBody,
  rateLimited, supa, currentUser, cleanText, cleanWhatsapp, slugify,
  mapVendor, mapProduct, mapCombo
} = require("./_lib");

async function authRequest(path, body) {
  const res = await fetch(SUPABASE_URL + path, {
    method: "POST",
    headers: { apikey: SERVICE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error_description || data.msg || data.message || "Authentication failed.");
  }
  return data;
}

async function dashboardDb(user) {
  if (user.role === "admin") {
    const [vendors, products, combos] = await Promise.all([
      supa("/rest/v1/vendors?select=*&order=created_at.asc"),
      supa("/rest/v1/products?select=*&order=created_at.asc"),
      supa("/rest/v1/combos?select=*&order=created_at.asc")
    ]);
    return { vendors: vendors.map(mapVendor), products: products.map(mapProduct), combos: combos.map(mapCombo) };
  }
  if (!user.vendorId) return { vendors: [], products: [], combos: [] };
  const filter = "vendor_id=eq." + encodeURIComponent(user.vendorId);
  const [vendors, products, combos] = await Promise.all([
    supa("/rest/v1/vendors?id=eq." + encodeURIComponent(user.vendorId) + "&select=*"),
    supa("/rest/v1/products?" + filter + "&select=*&order=created_at.asc"),
    supa("/rest/v1/combos?" + filter + "&select=*&order=created_at.asc")
  ]);
  return { vendors: vendors.map(mapVendor), products: products.map(mapProduct), combos: combos.map(mapCombo) };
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
    const email = cleanText(body.email, 160).toLowerCase();
    const password = String(body.password || "");
    const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
    if (rateLimited(ip + ":" + email, 12, 10 * 60 * 1000)) {
      return send(res, 429, { error: "Too many attempts. Please wait a few minutes and try again." });
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return send(res, 400, { error: "Enter a valid email address." });
    if (password.length < 8) return send(res, 400, { error: "Password must be at least 8 characters." });

    if (body.action === "login") {
      const session = await authRequest("/auth/v1/token?grant_type=password", { email, password });
      const user = await currentUser({ headers: { authorization: "Bearer " + session.access_token } });
      if (!user) return send(res, 401, { error: "Login failed. Please try again." });
      return send(res, 200, {
        token: session.access_token,
        user: { email: user.email, role: user.role, vendorId: user.vendorId }
      });
    }

    if (body.action === "signup") {
      const businessName = cleanText(body.businessName, 80);
      const location = cleanText(body.location, 80);
      const whatsapp = cleanWhatsapp(body.whatsapp);
      if (!businessName || !location || whatsapp.replace(/\D/g, "").length < 10) {
        return send(res, 400, { error: "Business name, location and a valid WhatsApp number are required." });
      }
      const created = await authRequest("/auth/v1/signup", { email, password });
      const authUser = created.user || created;
      if (!authUser || !authUser.id) throw new Error("Signup failed. Please try again.");

      let slug = slugify(businessName);
      const existing = await supa("/rest/v1/vendors?slug=eq." + encodeURIComponent(slug) + "&select=id");
      if (Array.isArray(existing) && existing.length) slug += "-" + Math.random().toString(36).slice(2, 6);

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
        body: { id: authUser.id, email, role: ADMIN_EMAILS.indexOf(email) !== -1 ? "admin" : "vendor", vendor_id: vendor.id }
      });

      if (created.access_token) {
        return send(res, 200, {
          token: created.access_token,
          user: { email, role: ADMIN_EMAILS.indexOf(email) !== -1 ? "admin" : "vendor", vendorId: vendor.id },
          message: "Shop created and pending admin approval."
        });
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
