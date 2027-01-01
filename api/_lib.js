// Shared helpers for Surprise!! serverless functions.
const crypto = require("crypto");
// Secrets come only from Vercel environment variables, never from code.
const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "")
  .split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);

function configured() {
  return Boolean(SUPABASE_URL && SERVICE_KEY);
}

function send(res, status, body, cacheControl) {
  res.status(status).setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", cacheControl || "no-store");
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
    err.code = (data && data.code) || ("supabase_" + res.status);
    throw err;
  }
  return data;
}

// Verify a Supabase Auth access token and resolve role/vendor.
async function currentUser(req, opts) {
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
  const meta = authUser.user_metadata || {};
  // Light mode for card sending: identity only, no profile/claim DB
  // queries. Card creation needs a verified email, not a vendor role.
  if (opts && opts.light) {
    return {
      id: authUser.id, email,
      name: cleanText(meta.full_name || meta.name || "", 60),
      role: ADMIN_EMAILS.indexOf(email) !== -1 ? "admin" : "sender",
      vendorId: null, token
    };
  }
  const isSenderAccount = meta.account_type === "sender";
  const profiles = await supa("/rest/v1/profiles?id=eq." + encodeURIComponent(authUser.id) + "&select=*");
  let profile = Array.isArray(profiles) && profiles[0] ? profiles[0] : null;
  const isAdmin = ADMIN_EMAILS.indexOf(email) !== -1 || (profile && profile.role === "admin");
  let vendorId = profile ? profile.vendor_id : null;
  // Claim-on-login: an unowned shop whose owner_email an admin pre-set to
  // this exact email links to this account. Never links an owned shop.
  if (!isAdmin && !vendorId && !isSenderAccount) {
    try {
      const claimable = await supa("/rest/v1/vendors?owner_email=eq." + encodeURIComponent(email) + "&owner_id=is.null&select=*");
      if (Array.isArray(claimable) && claimable.length === 1) {
        vendorId = claimable[0].id;
        await supa("/rest/v1/vendors?id=eq." + encodeURIComponent(vendorId), {
          method: "PATCH", body: { owner_id: authUser.id, owner_email: email }
        });
        const saved = await supa("/rest/v1/profiles", {
          method: "POST",
          headers: { Prefer: "resolution=merge-duplicates,return=representation" },
          body: { id: authUser.id, email, role: "vendor", vendor_id: vendorId }
        });
        profile = Array.isArray(saved) && saved[0] ? saved[0] : profile;
      }
    } catch (e) { /* linking is best-effort; login still succeeds */ }
  }
  // Admin with no profile yet (e.g. confirmed email after signup): create it.
  if (isAdmin && !profile) {
    try {
      await supa("/rest/v1/profiles", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=representation" },
        body: { id: authUser.id, email, role: "admin", vendor_id: null }
      });
    } catch (e) { /* ADMIN_EMAILS still grants admin below */ }
  }
  const role = isAdmin ? "admin" : (vendorId ? "vendor" : "sender");
  return {
    id: authUser.id,
    email,
    name: cleanText(meta.full_name || meta.name || "", 60),
    role,
    vendorId: isAdmin ? (profile ? profile.vendor_id : null) : vendorId,
    token
  };
}

async function authRequest(path, body, accessToken, method) {
  const headers = { apikey: SERVICE_KEY, "Content-Type": "application/json" };
  if (accessToken) headers.Authorization = "Bearer " + accessToken;
  const res = await fetch(SUPABASE_URL + path, {
    method: method || "POST", headers, body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error_description || data.msg || data.message || "Authentication failed.");
    err.status = res.status;
    throw err;
  }
  return data;
}

// Fields the browser stores so a login survives access-token expiry:
// the short-lived access token plus the rotating refresh token.
function sessionFields(session) {
  if (!session || !session.access_token) return {};
  const expiresAt = session.expires_at
    ? Number(session.expires_at) * 1000
    : Date.now() + Number(session.expires_in || 3600) * 1000;
  return {
    token: session.access_token,
    refreshToken: session.refresh_token || "",
    expiresAt
  };
}

async function refreshSession(refreshToken) {
  const token = cleanText(refreshToken, 2000);
  if (!token) {
    const err = new Error("Please log in again.");
    err.status = 401;
    throw err;
  }
  return authRequest("/auth/v1/token?grant_type=refresh_token", { refresh_token: token });
}

// Sign out THIS device/browser only. Supabase logout defaults to
// global scope, which revokes refresh tokens on every device and
// was signing people out elsewhere. scope=local ends only the
// session belonging to this access token.
const RESET_REDIRECT_URL = "https://usesurprise.cv/reset-password";
const RESET_GENERIC_MESSAGE = "If an account exists for that email, a password reset link is on its way. Check your inbox and spam folder.";

// Ask Supabase to email a recovery link. Callers always answer with
// the generic message so this endpoint cannot be used to discover
// whether an email has an account.
// Cloudflare Turnstile via Supabase Auth CAPTCHA. The browser sends
// captchaToken only when TURNSTILE_SITE_KEY is set (see api/config.js
// and assets/captcha.js); until then this returns {} and every auth
// request body is byte-identical to before. The Turnstile SECRET key
// lives only in Supabase Auth settings, never in this codebase.
function captchaMeta(body) {
  const token = cleanText(body && body.captchaToken, 4000);
  return token ? { gotrue_meta_security: { captcha_token: token } } : {};
}

async function requestPasswordReset(email, captchaToken) {
  return authRequest(
    "/auth/v1/recover?redirect_to=" + encodeURIComponent(RESET_REDIRECT_URL),
    Object.assign({ email }, captchaMeta({ captchaToken }))
  );
}

// Exchange the token Supabase puts in the recovery email link for a
// short-lived session. Supports the token_hash form (verify OTP) and
// a PKCE auth code when one is present.
async function exchangeRecoveryToken(body) {
  body = body || {};
  if (body.tokenHash) {
    return authRequest("/auth/v1/verify", {
      type: "recovery",
      token_hash: cleanText(body.tokenHash, 2000)
    });
  }
  if (body.code) {
    return authRequest("/auth/v1/token?grant_type=pkce", {
      auth_code: cleanText(body.code, 2000),
      code_verifier: cleanText(body.codeVerifier, 500)
    });
  }
  return null;
}

async function resetPasswordWithToken(accessToken, password) {
  return authRequest("/auth/v1/user", { password }, accessToken, "PUT");
}

async function revokeSession(accessToken) {
  if (!accessToken) return;
  try { await authRequest("/auth/v1/logout?scope=local", null, accessToken); } catch (e) { /* already expired/revoked */ }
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
    imageKey: row.image_key || "", status: row.status, ownerEmail: row.owner_email || "",
    ownerClaimed: !!row.owner_id
  };
}
// Public catalogue view: never expose owner email/id. Authenticated
// dashboard responses use mapVendor, which keeps ownerEmail for admin
// edit and the vendor's own view.
function mapPublicVendor(row) {
  const vendor = mapVendor(row);
  delete vendor.ownerEmail;
  delete vendor.ownerClaimed;
  delete vendor.owner_id;
  delete vendor.ownerId;
  return vendor;
}
function uploadedImageUrl(table, row) {
  if (!row || !row.id || !/^data:image\//.test(row.image || "")) return "";
  var version = crypto.createHash("sha256").update(row.image).digest("hex").slice(0, 16);
  return "/api/product-image?table=" + table + "&id=" + encodeURIComponent(row.id) + "&v=" + version;
}
function mapProduct(row) {
  return {
    id: row.id, vendorId: row.vendor_id, name: row.name, category: row.category || "Other",
    price: row.price === null || row.price === undefined ? null : Number(row.price),
    image: row.image || "", imageUrl: uploadedImageUrl("products", row), imageKey: row.image_key || ""
  };
}
function mapCombo(row) {
  return {
    id: row.id, vendorId: row.vendor_id, name: row.name, description: row.description || "",
    // Optional vendor-set combo price. Undefined until the price column
    // migration runs (select=* simply omits it), so this stays null-safe.
    price: row.price === null || row.price === undefined ? null : Number(row.price),
    image: row.image || "", imageUrl: uploadedImageUrl("combos", row), imageKey: row.image_key || "",
    items: Array.isArray(row.items) ? row.items : []
  };
}

module.exports = {
  SUPABASE_URL, SERVICE_KEY, ADMIN_EMAILS, configured, send, readBody,
  rateLimited, supa, currentUser, authRequest, sessionFields,
  refreshSession, revokeSession, requestPasswordReset, captchaMeta,
  exchangeRecoveryToken, resetPasswordWithToken,
  RESET_REDIRECT_URL, RESET_GENERIC_MESSAGE, cleanText, cleanWhatsapp, slugify,
  validImage, mapVendor, mapPublicVendor, mapProduct, mapCombo
};
