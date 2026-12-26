const {
  configured, send, readBody, supa, currentUser,
  cleanText, cleanWhatsapp, slugify, validImage
} = require("./_lib");

const TABLES = { vendor: "vendors", product: "products", combo: "combos" };
const STATUSES = ["pending", "approved", "suspended", "rejected"];

function isUuid(v) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(v || ""));
}

function fail(res, status, error, code, context) {
  const requestId = Math.random().toString(36).slice(2, 10);
  console.error(JSON.stringify(Object.assign({
    event: "manage_error", code, status, requestId
  }, context || {})));
  return send(res, status, { error, code, requestId });
}

function isDuplicateNameError(err) {
  return String(err && err.code || "") === "23505" ||
    /duplicate key|unique constraint/i.test(String(err && err.message || ""));
}

function suffixedName(name, n, maxLength) {
  const suffix = " (" + n + ")";
  return String(name).slice(0, Math.max(1, maxLength - suffix.length)).trimEnd() + suffix;
}

// Vendors naturally reuse names ("Up and down" in another colour).
// The live DB still has a unique (vendor_id, name) index from the seed
// schema, so a duplicate create used to fail with db_23505. Retry with
// " (2)", " (3)", ... " (10)" instead of losing the vendor's work.
// Works whether or not the optional drop-index SQL has been run.
async function createWithUniqueName(table, row, entity) {
  if (entity !== "product" && entity !== "combo") {
    const created = await supa("/rest/v1/" + table, { method: "POST", body: row });
    return { record: created[0] };
  }
  const maxLength = entity === "product" ? 100 : 80;
  const originalName = row.name;
  let lastError = null;
  for (let attempt = 1; attempt <= 10; attempt++) {
    const attemptRow = Object.assign({}, row, {
      name: attempt === 1 ? originalName : suffixedName(originalName, attempt, maxLength)
    });
    try {
      const created = await supa("/rest/v1/" + table, { method: "POST", body: attemptRow });
      const result = { record: created[0] };
      if (attempt > 1) result.renamedFrom = originalName;
      return result;
    } catch (err) {
      if (!isDuplicateNameError(err)) throw err;
      lastError = err;
    }
  }
  const exhausted = new Error("Too many items already use this name.");
  exhausted.code = "duplicate_name_exhausted";
  exhausted.status = 409;
  exhausted.cause = lastError;
  throw exhausted;
}

async function getRow(table, id) {
  const rows = await supa("/rest/v1/" + table + "?id=eq." + encodeURIComponent(id) + "&select=*");
  return Array.isArray(rows) && rows[0] ? rows[0] : null;
}

module.exports = async (req, res) => {
  if (!configured()) return fail(res, 503, "Live accounts are not configured yet.", "not_configured");
  if (req.method !== "POST") return fail(res, 405, "Method not allowed.", "method_not_allowed");
  try {
    const user = await currentUser(req);
    if (!user) return fail(res, 401, "Please log in again.", "auth_required");
    const body = readBody(req);
    const entity = body.entity;
    const action = body.action;
    const data = body.data || {};
    const table = TABLES[entity];
    if (!table || ["create", "update", "delete"].indexOf(action) === -1) {
      return fail(res, 400, "Unknown request.", "unknown_request", { entity, action });
    }
    const isAdmin = user.role === "admin";

    // Resolve the vendor this operation belongs to and enforce ownership.
    let existing = null;
    if (action !== "create") {
      if (!isUuid(data.id)) return fail(res, 400, "Missing record id.", "missing_record_id", { entity, action });
      existing = await getRow(table, data.id);
      if (!existing) return fail(res, 404, "Record not found.", "record_not_found", { entity, action });
    }
    let vendorId = null;
    if (entity === "vendor") vendorId = existing ? existing.id : null;
    else vendorId = existing ? existing.vendor_id : data.vendorId;
    if (!isAdmin) {
      if (!user.vendorId) return fail(res, 403, "Your account is not linked to a shop yet.", "shop_not_linked", { entity, action });
      if (entity === "vendor" && action === "create") return fail(res, 403, "Vendors cannot create extra shops.", "vendor_create_forbidden", { entity, action });
      if (String(vendorId) !== String(user.vendorId)) return fail(res, 403, "You can only manage your own shop.", "ownership_forbidden", { entity, action });
    }

    if (action === "delete") {
      await supa("/rest/v1/" + table + "?id=eq." + encodeURIComponent(data.id), { method: "DELETE" });
      return send(res, 200, { ok: true });
    }

    let row = {};
    if (entity === "vendor") {
      // Partial updates (approve/reject/suspend buttons send only id+status)
      // keep the existing values for every field not supplied.
      const base = existing || {};
      const pick = (key, fallback) => (data[key] === undefined ? fallback : data[key]);
      const name = cleanText(pick("name", base.name), 80);
      if (!name) return fail(res, 400, "Business name is required.", "vendor_name_required", { entity, action });
      row = {
        name,
        location: cleanText(pick("location", base.location), 80),
        whatsapp: cleanWhatsapp(pick("whatsapp", base.whatsapp)),
        delivery_areas: cleanText(pick("deliveryAreas", base.delivery_areas), 120),
        tagline: cleanText(pick("tagline", base.tagline), 90),
        cover: ["rose", "plum", "gold", "olive"].indexOf(pick("cover", base.cover)) !== -1 ? pick("cover", base.cover) : "",
        description: cleanText(pick("description", base.description), 300)
      };
      if (action === "create") {
        row.slug = slugify(name);
        const clash = await supa("/rest/v1/vendors?slug=eq." + encodeURIComponent(row.slug) + "&select=id");
        if (Array.isArray(clash) && clash.length) row.slug += "-" + Math.random().toString(36).slice(2, 6);
        row.status = isAdmin && STATUSES.indexOf(data.status) !== -1 ? data.status : "pending";
        // Admin-created shops stay unowned until the owner claims them by
        // signing up with this owner_email. Blank = not claimable yet.
        row.owner_email = "";
        row.owner_id = null;
      } else if (isAdmin && STATUSES.indexOf(data.status) !== -1) {
        row.status = data.status;
      }
      // Only an admin may set the claiming owner email. Changing it to a
      // different person unlinks the previous owner so the new owner can claim.
      if (isAdmin && data.ownerEmail !== undefined) {
        const ownerEmail = cleanText(data.ownerEmail, 160).toLowerCase();
        if (ownerEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ownerEmail)) {
          return fail(res, 400, "Owner email must be a valid email address, or left blank.", "owner_email_invalid", { entity, action });
        }
        row.owner_email = ownerEmail;
        if (existing && ownerEmail !== String(existing.owner_email || "").toLowerCase()) {
          row.owner_id = null;
        }
      }
      // Vendors can never change their own status, slug or owner email.
    } else if (entity === "product") {
      const name = cleanText(data.name, 100);
      if (!name) return fail(res, 400, "Product name is required.", "product_name_required", { entity, action });
      if (!isUuid(vendorId)) return fail(res, 400, "Choose a vendor for this product.", "product_vendor_invalid", { entity, action });
      if (!validImage(data.image || "")) return fail(res, 400, "Photo is too large or not a supported image. Tap Start fresh, choose the photo again, then save.", "product_image_invalid", { entity, action, imageKB: Math.round(String(data.image || "").length / 1024) });
      const price = data.price === null || data.price === undefined || data.price === "" ? null : Number(data.price);
      if (price !== null && (!isFinite(price) || price < 0 || price > 100000000)) {
        return fail(res, 400, "Enter a valid price, or leave it empty.", "product_price_invalid", { entity, action });
      }
      row = {
        vendor_id: vendorId, name,
        category: cleanText(data.category, 60) || "Other",
        price
      };
      // Omitted image = keep existing photo (dashboard no longer
      // downloads base64 photos just to send them back on edit).
      if (data.image !== undefined) row.image = data.image || "";
      if (data.imageKey !== undefined) row.image_key = cleanText(data.imageKey, 20);
      if (action === "create") { if (row.image === undefined) row.image = ""; if (row.image_key === undefined) row.image_key = ""; }
    } else if (entity === "combo") {
      const name = cleanText(data.name, 80);
      const items = Array.isArray(data.items) ? data.items.map(String).slice(0, 12) : [];
      if (!name || items.length < 2) return fail(res, 400, "Combo needs a name and at least 2 items.", "combo_invalid", { entity, action });
      if (!isUuid(vendorId)) return fail(res, 400, "Choose a vendor for this combo.", "combo_vendor_invalid", { entity, action });
      if (!validImage(data.image || "")) return fail(res, 400, "Photo is too large or not a supported image.", "combo_image_invalid", { entity, action, imageKB: Math.round(String(data.image || "").length / 1024) });
      // Items must belong to the same vendor.
      const owned = await supa("/rest/v1/products?vendor_id=eq." + encodeURIComponent(vendorId) + "&select=id");
      const ownedIds = {};
      (owned || []).forEach((p) => { ownedIds[String(p.id)] = true; });
      if (!items.every((id) => ownedIds[id])) return fail(res, 400, "Combo items must be products from the same vendor.", "combo_items_forbidden", { entity, action });
      const comboPrice = data.price === null || data.price === undefined || data.price === "" ? null : Number(data.price);
      if (comboPrice !== null && (!isFinite(comboPrice) || comboPrice < 0 || comboPrice > 100000000)) {
        return fail(res, 400, "Enter a valid combo price, or leave it empty.", "combo_price_invalid", { entity, action });
      }
      row = {
        vendor_id: vendorId, name,
        description: cleanText(data.description, 160),
        price: comboPrice,
        items
      };
      if (data.image !== undefined) row.image = data.image || "";
      if (data.imageKey !== undefined) row.image_key = cleanText(data.imageKey, 20);
      if (action === "create") { if (row.image === undefined) row.image = ""; if (row.image_key === undefined) row.image_key = ""; }
    }

    if (action === "create") {
      try {
        const result = await createWithUniqueName(table, row, entity);
        return send(res, 200, Object.assign({ ok: true }, result));
      } catch (err) {
        if (err.code === "duplicate_name_exhausted") {
          return fail(res, 409,
            "You already have 10 " + entity + "s with this name. Please give this one a slightly different name, then save again.",
            "duplicate_name", { entity, action });
        }
        throw err;
      }
    }
    let updated;
    try {
      updated = await supa("/rest/v1/" + table + "?id=eq." + encodeURIComponent(data.id), {
        method: "PATCH", body: row
      });
    } catch (err) {
      if ((entity === "product" || entity === "combo") && isDuplicateNameError(err)) {
        return fail(res, 409,
          "Another " + entity + " in your shop already uses the name \u201c" + row.name + "\u201d. Please change the name slightly, for example add the colour, then save again.",
          "duplicate_name", { entity, action });
      }
      throw err;
    }
    return send(res, 200, { ok: true, record: updated[0] });
  } catch (err) {
    // Combo price column not migrated yet: say so plainly instead of a
    // raw database error. The price is NOT silently dropped.
    if (/price/i.test(err.message || "") && /(column|schema cache|does not exist)/i.test(err.message || "")) {
      return fail(res, 503, "Combo pricing is not set up yet. The admin needs to run supabase-shared-cards.sql once in Supabase, then save again.", "combo_price_setup_pending");
    }
    const dbCode = String(err.code || "database_error").replace(/[^a-zA-Z0-9_.-]/g, "_").slice(0, 80);
    return fail(res, 502, "Could not save. Please tap Retry save. If it repeats, copy the diagnostic code and send it to Goodness.",
      "db_" + dbCode, { dbStatus: err.status || 0 });
  }
};
