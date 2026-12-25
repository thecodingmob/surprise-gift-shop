// Serves one vendor-uploaded product/combo photo from Supabase.
// Catalogue JSON carries only this URL, so /api/data stays small and
// browsers lazy-load/cache each photo independently.
const { configured, supa } = require("./_lib");

const TABLES = { products: "products", combos: "combos" };

module.exports = async (req, res) => {
  if (!configured()) return res.status(503).end("Not configured");
  const table = TABLES[req.query && req.query.table];
  const id = String((req.query && req.query.id) || "");
  if (!table || !/^[0-9a-f-]{36}$/i.test(id)) return res.status(400).end("Bad image request");
  try {
    const rows = await supa("/rest/v1/" + table + "?id=eq." + encodeURIComponent(id) + "&select=image,vendor_id");
    const row = Array.isArray(rows) && rows[0];
    const match = row && /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(row.image || "");
    if (!match) return res.status(404).end("Image not found");
    const vendors = await supa("/rest/v1/vendors?id=eq." + encodeURIComponent(row.vendor_id) + "&status=eq.approved&select=id");
    if (!Array.isArray(vendors) || !vendors.length) return res.status(404).end("Image not found");
    const body = Buffer.from(match[2], "base64");
    res.status(200);
    res.setHeader("Content-Type", match[1]);
    res.setHeader("Content-Length", body.length);
    // URL contains a hash of the image, so immutable caching is safe.
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.end(body);
  } catch (err) {
    res.status(502).end("Could not load image");
  }
};
