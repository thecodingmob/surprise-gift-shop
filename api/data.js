const { configured, send, supa, mapPublicVendor, mapProduct, mapCombo } = require("./_lib");

const CACHE = "public, max-age=30, s-maxage=60, stale-while-revalidate=300";

// Public catalogue: approved vendors and their products/combos only.
// CDN-cached for a minute so viral card traffic does not hit Supabase
// on every page view; price/vendor edits appear within about a minute.
module.exports = async (req, res) => {
  if (!configured()) return send(res, 200, { vendors: [], products: [], combos: [], configured: false }, CACHE);
  try {
    const vendors = await supa("/rest/v1/vendors?status=eq.approved&select=id,slug,name,location,whatsapp,delivery_areas,tagline,cover,description,photo,image_key,status,created_at&order=created_at.asc");
    const ids = vendors.map((v) => v.id);
    let products = [];
    let combos = [];
    if (ids.length) {
      const filter = "vendor_id=in.(" + ids.join(",") + ")";
      const results = await Promise.all([
        supa("/rest/v1/products?" + filter + "&select=id,vendor_id,name,category,price,image,image_key,created_at&order=created_at.asc"),
        supa("/rest/v1/combos?" + filter + "&select=id,vendor_id,name,description,price,image,image_key,items,created_at&order=created_at.asc")
      ]);
      products = results[0];
      combos = results[1];
    }
    // Drop bulky uploaded image data when a lightweight thumbnail key
    // exists; the client renders /assets/product-thumbs/<key>.svg.
    const slim = (row) => {
      const mapped = row;
      if (mapped.imageKey) mapped.image = "";
      return mapped;
    };
    send(res, 200, {
      configured: true,
      vendors: vendors.map(mapPublicVendor).map(slim),
      products: products.map(mapProduct).map(slim),
      combos: combos.map(mapCombo).map(slim)
    }, CACHE);
  } catch (err) {
    send(res, 502, { error: "Could not load shop data. Please try again." });
  }
};
