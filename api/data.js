const { configured, send, supa, mapPublicVendor, mapProduct, mapCombo } = require("./_lib");

// Public catalogue: approved vendors and their products/combos only.
module.exports = async (req, res) => {
  if (!configured()) return send(res, 200, { vendors: [], products: [], combos: [], configured: false });
  try {
    const vendors = await supa("/rest/v1/vendors?status=eq.approved&select=id,slug,name,location,whatsapp,delivery_areas,tagline,cover,description,photo,image_key,status,created_at&order=created_at.asc");
    const ids = vendors.map((v) => v.id);
    let products = [];
    let combos = [];
    if (ids.length) {
      const filter = "vendor_id=in.(" + ids.join(",") + ")";
      products = await supa("/rest/v1/products?" + filter + "&select=*&order=created_at.asc");
      combos = await supa("/rest/v1/combos?" + filter + "&select=*&order=created_at.asc");
    }
    send(res, 200, {
      configured: true,
      vendors: vendors.map(mapPublicVendor),
      products: products.map(mapProduct),
      combos: combos.map(mapCombo)
    });
  } catch (err) {
    send(res, 502, { error: "Could not load shop data. Please try again." });
  }
};
