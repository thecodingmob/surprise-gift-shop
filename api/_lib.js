// Shared helpers for Surprise!! serverless functions.
// Secrets come only from Vercel environment variables, never from code.
const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "")
  .split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);

function configured() {
  return Boolean(SUPABASE_URL && SERVICE_KEY);
}

function send(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function readBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "string") {
    try { return JSON.parse(req.body); } catch (e) { return {}; }
  }
  return req.body;
}

// Basic per-instance rate limit for auth attempts.
const attempts = new Map();
function rateLimited(key, limit, windowMs) {
  const now = Date.now();
  const list = (attempts.get(key) || []).filter((t) => now - t < windowMs);
  list.push(now);
  attempts.set(key, list);
  return list.length > limit;
}

async function supa(path, options) {
  options = options || {};
  const res = await fetch(SUPABASE_URL + path, {
    method: options.method || "GET",
    headers: Object.assign({
      apikey: SERVICE_KEY,
      Authorization: "Bearer " + SERVICE_KEY,
      "Content-Type": "application/json",
      Prefer: "return=representation"
    }, options.headers || {}),
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
  if (!res.ok) {
    const message = (data && (data.message || data.msg || data.error_description || data.error)) || ("Supabase request failed (" + res.status + ")");
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return data;
}

// Verify a Supabase Auth access token and resolve role/vendor.
async function currentUser(req) {
  const header = req.headers.authorization || "";
  const token = header.replace(/^Bearer\s+/i, "");
  if (!token) return null;
  let authUser;
  try {
    const res = await fetch(SUPABASE_URL + "/auth/v1/user", {
      headers: { apikey: SERVICE_KEY, Authorization: "Bearer " + token }
    });
    if (!res.ok) return null;
    authUser = await res.json();
  } catch (e) { return null; }
  if (!authUser || !authUser.id || !authUser.email) return null;
  const email = String(authUser.email).toLowerCase();
  const profiles = await supa("/rest/v1/profiles?id=eq." + encodeURIComponent(authUser.id) + "&select=*");
  const profile = Array.isArray(profiles) && profiles[0] ? profiles[0] : null;
  const isAdmin = ADMIN_EMAILS.indexOf(email) !== -1 || (profile && profile.role === "admin");
  return {
    id: authUser.id,
    email,
    role: isAdmin ? "admin" : "vendor",
    vendorId: profile ? profile.vendor_id : null,
    token
  };
}

function cleanText(value, max) {
  return String(value == null ? "" : value).trim().slice(0, max || 300);
}
function cleanWhatsapp(value) {
  return String(value || "").replace(/[^\d+]/g, "").slice(0, 20);
}
function slugify(name) {
  return String(name || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "vendor";
}
function validImage(value) {
  if (!value) return true;
  if (typeof value !== "string") return false;
  if (value.length > 450000) return false; // ~330 KB binary cap
  return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value);
}

function mapVendor(row) {
  return {
    id: row.id, slug: row.slug, name: row.name, location: row.location || "",
    whatsapp: row.whatsapp || "", deliveryAreas: row.delivery_areas || "",
    tagline: row.tagline || "", cover: row.cover || "", description: row.description || "", photo: row.photo || "", image: row.photo || "",
    imageKey: row.image_key || "", status: row.status, ownerEmail: row.owner_email || ""
  };
}
function mapProduct(row) {
  return {
    id: row.id, vendorId: row.vendor_id, name: row.name, category: row.category || "Other",
    price: row.price === null || row.price === undefined ? null : Number(row.price),
    image: row.image || "", imageKey: row.image_key || ""
  };
}
function mapCombo(row) {
  return {
    id: row.id, vendorId: row.vendor_id, name: row.name, description: row.description || "",
    image: row.image || "", imageKey: row.image_key || "",
    items: Array.isArray(row.items) ? row.items : []
  };
}

module.exports = {
  SUPABASE_URL, SERVICE_KEY, ADMIN_EMAILS, configured, send, readBody,
  rateLimited, supa, currentUser, cleanText, cleanWhatsapp, slugify,
  validImage, mapVendor, mapProduct, mapCombo
};
