const { configured, send, supa, mapPublicVendor, mapProduct, mapCombo } = require("./_lib");

const CACHE = "public, max-age=30, s-maxage=120, stale-while-revalidate=600";

// Public catalogue: approved vendors and their products/combos only.
// All three tables fetch in parallel (one Supabase round trip of
// latency, not two), then unapproved vendors' items are dropped
// server-side. CDN-cached so viral traffic does not hit Supabase on
// every page view; edits appear within about two minutes, and the
// client also revalidates in the background.
module.exports = async (req, res) => {
  if (!configured()) return send(res, 200, { vendors: [], products: [], combos: [], configured: false }, CACHE);
  try {
    const [vendors, products, combos] = await Promise.all([
      supa("/rest/v1/vendors?status=eq.approved&select=id,slug,name,location,whatsapp,delivery_areas,tagline,cover,description,image_key,status&order=created_at.asc"),
      supa("/rest/v1/products?select=id,vendor_id,name,category,price,image,image_key&order=created_at.asc"),
      supa("/rest/v1/combos?select=id,vendor_id,name,description,price,image,image_key,items&order=created_at.asc")
    ]);
    const approved = new Set(vendors.map((v) => String(v.id)));
    // Never ship base64 photos or empty fields in catalogue JSON.
    // Uploaded photos load lazily via imageUrl; seed photos via
    // /assets/product-thumbs/<key>.svg.
    const slim = (row) => {
      if (row.imageKey || row.imageUrl) delete row.image;
      for (const key of Object.keys(row)) {
        if (row[key] === "" || row[key] === null || row[key] === undefined) delete row[key];
      }
      return row;
    };
    const mappedProducts = products
      .filter((p) => approved.has(String(p.vendor_id)))
      .map(mapProduct).map(slim);
    const productImage = {};
    mappedProducts.forEach((item) => { productImage[String(item.id)] = item.imageUrl || ""; });
    const mappedCombos = combos
      .filter((c) => approved.has(String(c.vendor_id)))
      .map(mapCombo)
      .map((combo) => {
        if (!combo.imageUrl && combo.items && combo.items.length) combo.imageUrl = productImage[String(combo.items[0])] || "";
        return slim(combo);
      });
    send(res, 200, {
      configured: true,
      vendors: vendors.map(mapPublicVendor).map(slim),
      products: mappedProducts,
      combos: mappedCombos
    }, CACHE);
  } catch (err) {
    send(res, 502, { error: "Could not load shop data. Please try again." });
  }
};
