const { configured, send, supa, mapPublicVendor, mapProduct, mapCombo } = require("./_lib");

const CACHE = "public, max-age=30, s-maxage=120, stale-while-revalidate=600";

// Public catalogue: approved vendors and their products/combos only.
// All queries fetch in parallel (one Supabase round trip of latency).
//
// Speed note (2026-12-31): this endpoint used to select the `image`
// column for every product/combo — megabytes of base64 photos moved
// from Supabase to Vercel on every CDN miss, only to hash each photo
// for its image URL. That made cold catalogue requests take ~2-2.7s
// and vendor profiles sat on "Loading…" the whole time. Now the
// catalogue selects no photo data at all; two extra id-only queries
// (filtered server-side) say which rows have an uploaded photo, and
// the photo itself loads lazily via /api/product-image with ETag
// revalidation. CDN-cached so viral traffic does not hit Supabase on
// every page view; edits appear within about two minutes, and the
// client also revalidates in the background.
module.exports = async (req, res) => {
  if (!configured()) return send(res, 200, { vendors: [], products: [], combos: [], configured: false }, CACHE);
  try {
    const [vendors, products, combos, productPhotos, comboPhotos] = await Promise.all([
      supa("/rest/v1/vendors?status=eq.approved&select=id,slug,name,location,whatsapp,delivery_areas,tagline,cover,description,image_key,status&order=created_at.asc"),
      supa("/rest/v1/products?select=id,vendor_id,name,category,price,image_key&order=created_at.asc"),
      supa("/rest/v1/combos?select=id,vendor_id,name,description,price,image_key,items&order=created_at.asc"),
      supa("/rest/v1/products?image=like.data%2A&select=id"),
      supa("/rest/v1/combos?image=like.data%2A&select=id")
    ]);
    const approved = new Set(vendors.map((v) => String(v.id)));
    const hasProductPhoto = new Set((productPhotos || []).map((r) => String(r.id)));
    const hasComboPhoto = new Set((comboPhotos || []).map((r) => String(r.id)));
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
      .map((row) => {
        const product = mapProduct(row);
        if (hasProductPhoto.has(String(row.id))) {
          product.imageUrl = "/api/product-image?table=products&id=" + encodeURIComponent(row.id);
        }
        return slim(product);
      });
    const productImage = {};
    mappedProducts.forEach((item) => { productImage[String(item.id)] = item.imageUrl || ""; });
    const mappedCombos = combos
      .filter((c) => approved.has(String(c.vendor_id)))
      .map((row) => {
        const combo = mapCombo(row);
        if (hasComboPhoto.has(String(row.id))) {
          combo.imageUrl = "/api/product-image?table=combos&id=" + encodeURIComponent(row.id);
        }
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
