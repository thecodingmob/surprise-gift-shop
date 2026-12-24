const {
  configured, send, readBody, supa, currentUser,
  cleanText, cleanWhatsapp, slugify, validImage
} = require("./_lib");

const TABLES = { vendor: "vendors", product: "products", combo: "combos" };
const STATUSES = ["pending", "approved", "suspended", "rejected"];

function isUuid(v) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(v || ""));
}

async function getRow(table, id) {
  const rows = await supa("/rest/v1/" + table + "?id=eq." + encodeURIComponent(id) + "&select=*");
  return Array.isArray(rows) && rows[0] ? rows[0] : null;
}

module.exports = async (req, res) => {
  if (!configured()) return send(res, 503, { error: "Live accounts are not configured yet." });
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed." });
  try {
    const user = await currentUser(req);
    if (!user) return send(res, 401, { error: "Please log in again." });
    const body = readBody(req);
    const entity = body.entity;
    const action = body.action;
    const data = body.data || {};
    const table = TABLES[entity];
    if (!table || ["create", "update", "delete"].indexOf(action) === -1) {
      return send(res, 400, { error: "Unknown request." });
    }
    const isAdmin = user.role === "admin";

    // Resolve the vendor this operation belongs to and enforce ownership.
    let existing = null;
    if (action !== "create") {
      if (!isUuid(data.id)) return send(res, 400, { error: "Missing record id." });
      existing = await getRow(table, data.id);
      if (!existing) return send(res, 404, { error: "Record not found." });
    }
    let vendorId = null;
    if (entity === "vendor") vendorId = existing ? existing.id : null;
    else vendorId = existing ? existing.vendor_id : data.vendorId;
    if (!isAdmin) {
      if (!user.vendorId) return send(res, 403, { error: "Your account is not linked to a shop yet." });
      if (entity === "vendor" && action === "create") return send(res, 403, { error: "Vendors cannot create extra shops." });
      if (String(vendorId) !== String(user.vendorId)) return send(res, 403, { error: "You can only manage your own shop." });
    }

    if (action === "delete") {
      await supa("/rest/v1/" + table + "?id=eq." + encodeURIComponent(data.id), { method: "DELETE" });
      return send(res, 200, { ok: true });
    }

    let row = {};
    if (entity === "vendor") {
      const name = cleanText(data.name, 80);
      if (!name) return send(res, 400, { error: "Business name is required." });
      row = {
        name,
        location: cleanText(data.location, 80),
        whatsapp: cleanWhatsapp(data.whatsapp),
        delivery_areas: cleanText(data.deliveryAreas, 120),
        tagline: cleanText(data.tagline, 90),
        cover: ["rose", "plum", "gold", "olive"].indexOf(data.cover) !== -1 ? data.cover : "",
        description: cleanText(data.description, 300)
      };
      if (action === "create") {
        row.slug = slugify(name);
        const clash = await supa("/rest/v1/vendors?slug=eq." + encodeURIComponent(row.slug) + "&select=id");
        if (Array.isArray(clash) && clash.length) row.slug += "-" + Math.random().toString(36).slice(2, 6);
        row.status = isAdmin && STATUSES.indexOf(data.status) !== -1 ? data.status : "pending";
        row.owner_email = user.email;
      } else if (isAdmin && STATUSES.indexOf(data.status) !== -1) {
        row.status = data.status;
      }
      // Vendors can never change their own status or slug.
    } else if (entity === "product") {
      const name = cleanText(data.name, 100);
      if (!name) return send(res, 400, { error: "Product name is required." });
      if (!isUuid(vendorId)) return send(res, 400, { error: "Choose a vendor for this product." });
      if (!validImage(data.image || "")) return send(res, 400, { error: "Photo is too large or not a supported image." });
      const price = data.price === null || data.price === undefined || data.price === "" ? null : Number(data.price);
      if (price !== null && (!isFinite(price) || price < 0 || price > 100000000)) {
        return send(res, 400, { error: "Enter a valid price, or leave it empty." });
      }
      row = {
        vendor_id: vendorId, name,
        category: cleanText(data.category, 60) || "Other",
        price, image: data.image || "", image_key: cleanText(data.imageKey, 20)
      };
    } else if (entity === "combo") {
      const name = cleanText(data.name, 80);
      const items = Array.isArray(data.items) ? data.items.map(String).slice(0, 12) : [];
      if (!name || items.length < 2) return send(res, 400, { error: "Combo needs a name and at least 2 items." });
      if (!isUuid(vendorId)) return send(res, 400, { error: "Choose a vendor for this combo." });
      if (!validImage(data.image || "")) return send(res, 400, { error: "Photo is too large or not a supported image." });
      // Items must belong to the same vendor.
      const owned = await supa("/rest/v1/products?vendor_id=eq." + encodeURIComponent(vendorId) + "&select=id");
      const ownedIds = {};
      (owned || []).forEach((p) => { ownedIds[String(p.id)] = true; });
      if (!items.every((id) => ownedIds[id])) return send(res, 400, { error: "Combo items must be products from the same vendor." });
      row = {
        vendor_id: vendorId, name,
        description: cleanText(data.description, 160),
        image: data.image || "", image_key: cleanText(data.imageKey, 20),
        items
      };
    }

    if (action === "create") {
      const created = await supa("/rest/v1/" + table, { method: "POST", body: row });
      return send(res, 200, { ok: true, record: created[0] });
    }
    const updated = await supa("/rest/v1/" + table + "?id=eq." + encodeURIComponent(data.id), {
      method: "PATCH", body: row
    });
    return send(res, 200, { ok: true, record: updated[0] });
  } catch (err) {
    return send(res, 502, { error: err.message || "Could not save. Please try again." });
  }
};
