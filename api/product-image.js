// Serves one vendor-uploaded product/combo photo from Supabase.
// Catalogue JSON carries only this URL, so /api/data stays small and
// browsers lazy-load/cache each photo independently.
//
// Speed notes (2026-12-31): the approved-vendor check runs in
// parallel with the photo fetch instead of after it (one Supabase
// round trip, not two). Responses carry an ETag so repeat views
// revalidate cheaply with a 304. New catalogue URLs have no version
// hash (hashing required shipping every photo through /api/data),
// so they use a short browser cache plus CDN stale-while-revalidate;
// legacy hashed URLs (?v=…) keep immutable caching.
const crypto = require("crypto");
const { configured, supa } = require("./_lib");

const TABLES = { products: "products", combos: "combos" };

module.exports = async (req, res) => {
  if (!configured()) return res.status(503).end("Not configured");
  const table = TABLES[req.query && req.query.table];
  const id = String((req.query && req.query.id) || "");
  if (!table || !/^[0-9a-f-]{36}$/i.test(id)) return res.status(400).end("Bad image request");
  try {
    const [rows, vendors] = await Promise.all([
      supa("/rest/v1/" + table + "?id=eq." + encodeURIComponent(id) + "&select=image,vendor_id"),
      supa("/rest/v1/vendors?status=eq.approved&select=id")
    ]);
    const row = Array.isArray(rows) && rows[0];
    const match = row && /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(row.image || "");
    const approved = Array.isArray(vendors) && vendors.some((v) => String(v.id) === String(row && row.vendor_id));
    if (!match || !approved) return res.status(404).end("Image not found");
    const body = Buffer.from(match[2], "base64");
    const etag = '"' + crypto.createHash("sha256").update(body).digest("hex").slice(0, 24) + '"';
    const hashed = Boolean(req.query && req.query.v);
    res.setHeader("ETag", etag);
    res.setHeader("Cache-Control", hashed
      ? "public, max-age=31536000, immutable"
      : "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400");
    if (req.headers["if-none-match"] === etag) return res.status(304).end();
    res.status(200);
    res.setHeader("Content-Type", match[1]);
    res.setHeader("Content-Length", body.length);
    res.end(body);
  } catch (err) {
    res.status(502).end("Could not load image");
  }
};
