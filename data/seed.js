// Surprise!! seed data: Licia Stores catalogue (44 products, 10 combos).
// Prices are intentionally empty: prices are not confirmed yet, so the
// site shows "Get price on WhatsApp" instead of inventing amounts.
window.SEED = {
  vendors: [
    {
      id: "licia-stores",
      slug: "licia-stores",
      name: "Licia Stores",
      location: "",
      whatsapp: "2349159464796",
      deliveryAreas: "",
      tagline: "Clothes, perfumes, bags and gift items for surprises",
      cover: "rose",
      description: "Clothes, bags, perfumes, teddies and gadgets for birthday and special-occasion gift combos. Browse the photos, pick a combo or single item, and order on WhatsApp.",
      photo: "",
      imageKey: "p34",
      status: "approved",
      ownerEmail: ""
    }
  ],
  products: [
    ["p01","Beaded charm bracelets","Jewellery & accessories"],
    ["p02","Stainless steel necklaces","Jewellery & accessories"],
    ["p03","Cross beanies","Clothes"],
    ["p04","Bow wide-leg jeans — light blue","Clothes"],
    ["p05","Bow wide-leg jeans — dark","Clothes"],
    ["p06","24K Pour Homme perfume 100ml","Perfumes & sprays"],
    ["p07","Afnan 9pm Rebel perfume 30ml","Perfumes & sprays"],
    ["p08","Mousuf body spray 200ml","Perfumes & sprays"],
    ["p09","Mousuf & Mousuf Wardi sprays","Perfumes & sprays"],
    ["p10","Fogg fragrance body sprays","Perfumes & sprays"],
    ["p11","Riggs London body sprays 250ml","Perfumes & sprays"],
    ["p12","Riggs London — Power, Voyage, Chief, The One","Perfumes & sprays"],
    ["p13","Dove anti-perspirant sprays","Perfumes & sprays"],
    ["p14","Nivea roll-ons — Men Fresh Active & Black & White","Perfumes & sprays"],
    ["p15","Nivea Black & White roll-ons","Perfumes & sprays"],
    ["p16","Tumblers with charms","Gadgets & lifestyle"],
    ["p17","Hello Kitty & glitter tumbler cups","Gadgets & lifestyle"],
    ["p18","Mini handheld fans","Gadgets & lifestyle"],
    ["p19","Mini fans — strawberry & carrot","Gadgets & lifestyle"],
    ["p20","Star patches","Gadgets & lifestyle"],
    ["p21","Turbo handheld fan with display","Gadgets & lifestyle"],
    ["p22","Menstrual heating belt","Gadgets & lifestyle"],
    ["p23","Ultra 3 smartwatch set with earbuds & 7 straps","Gadgets & lifestyle"],
    ["p24","Ring light with tripod & phone holder","Gadgets & lifestyle"],
    ["p25","Mea Culpa beanies","Clothes"],
    ["p26","Paisley head scarves","Clothes"],
    ["p27","Square chain sunglasses","Jewellery & accessories"],
    ["p28","That Girl beanies","Clothes"],
    ["p29","Foldable desk fans","Gadgets & lifestyle"],
    ["p30","Football jerseys","Clothes"],
    ["p31","Logo ringer crop tops","Clothes"],
    ["p32","Boxed quilted handbags","Bags & luggage"],
    ["p33","Giant brown teddy bear with scarf","Gifts & plush"],
    ["p34","I Love You teddy bears","Gifts & plush"],
    ["p35","Pink hard-shell luggage set with vanity case","Bags & luggage"],
    ["p36","Plain fitted crop tops","Clothes"],
    ["p37","Giant red teddy bear with bow","Gifts & plush"],
    ["p38","Giant panda plush","Gifts & plush"],
    ["p39","Fur-handle handbag & purse sets","Bags & luggage"],
    ["p40","Portable rechargeable blenders","Gadgets & lifestyle"],
    ["p41","Smart temperature-display vacuum flasks","Gadgets & lifestyle"],
    ["p42","Teddy bears — cream & pink with bows","Gifts & plush"],
    ["p43","Portable blenders with fruit","Gadgets & lifestyle"],
    ["p44","Red I Love You heart teddy bear","Gifts & plush"]
  ].map(function (row) {
    return {
      id: row[0],
      vendorId: "licia-stores",
      name: row[1],
      category: row[2],
      price: null,
      image: "",
      imageKey: row[0]
    };
  }),
  combos: [
    { id: "her-birthday-glow", vendorId: "licia-stores", name: "Her Birthday Glow", description: "A soft, pretty birthday surprise.", price: null, imageKey: "p34", image: "", items: ["p34","p32","p06","p01"] },
    { id: "soft-girl-surprise", vendorId: "licia-stores", name: "Soft Girl Surprise", description: "Cute, cosy and camera-ready.", price: null, imageKey: "p17", image: "", items: ["p36","p25","p17","p20"] },
    { id: "for-him", vendorId: "licia-stores", name: "For Him", description: "Sharp picks he will actually use.", price: null, imageKey: "p06", image: "", items: ["p06","p02","p41","p30"] },
    { id: "tech-lover", vendorId: "licia-stores", name: "Tech Lover", description: "For the gadget person in your life.", price: null, imageKey: "p23", image: "", items: ["p23","p24","p21"] },
    { id: "travel-ready", vendorId: "licia-stores", name: "Travel Ready", description: "Everything for her next trip.", price: null, imageKey: "p35", image: "", items: ["p35","p27","p41","p40"] },
    { id: "self-care-day", vendorId: "licia-stores", name: "Self-Care Day", description: "A gentle reset in a box.", price: null, imageKey: "p22", image: "", items: ["p22","p13","p15","p18"] },
    { id: "content-creator", vendorId: "licia-stores", name: "Content Creator", description: "Ring light, watch and main-character energy.", price: null, imageKey: "p24", image: "", items: ["p24","p23","p16","p27"] },
    { id: "big-love", vendorId: "licia-stores", name: "Big Love", description: "Go big or go home.", price: null, imageKey: "p37", image: "", items: ["p33","p39","p07"] },
    { id: "fresh-and-fit", vendorId: "licia-stores", name: "Fresh and Fit", description: "Smoothies, hydration and match day.", price: null, imageKey: "p43", image: "", items: ["p43","p41","p30","p10"] },
    { id: "sweet-and-simple", vendorId: "licia-stores", name: "Sweet and Simple", description: "Small, sweet and thoughtful.", price: null, imageKey: "p42", image: "", items: ["p42","p09","p01","p28"] }
  ]
};
