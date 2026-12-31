// Surprise!! shared site logic: navigation, data loading, rendering.
(function () {
  "use strict";
  var DEFAULT_WA = "2349159464796";
  var VENDOR_GREETING = "Hello, I found you on Surprise!!";
  var DEMO_KEY = "surprise_demo_db_v2";
  var ASSET_V = (document.querySelector('meta[name="surprise-version"]') || {}).content || "";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function imgSrc(item) {
    if (!item) return "";
    if (item.image) return item.image;
    if (item.imageUrl) return item.imageUrl;
    // Lightweight per-product thumbnail (about 6 KB). The old 1.6 MB
    // data/images.js bundle is no longer loaded by any page.
    if (item.imageKey && /^p\d+$/.test(item.imageKey)) return "/assets/product-thumbs/" + item.imageKey + ".svg";
    if (item.photo) return item.photo;
    return "";
  }
  // Card photos: uploaded photos are ~800px / 60-176 KB originals but
  // cards render ~340px wide, so serve resized WebP/AVIF via Vercel
  // image optimization with srcset. If optimization is unavailable,
  // onerror falls back to the original photo URL. Seed thumbnails
  // (already ~6-17 KB SVG-wrapped JPEGs) are served as-is.
  function cardImg(item, alt, opts) {
    opts = opts || {};
    var src = imgSrc(item);
    var priority = opts.priority
      ? ' loading="eager" fetchpriority="high"'
      : ' loading="lazy"';
    var attrs = ' alt="' + esc(alt) + '"' + priority + ' decoding="async"';
    if (src.indexOf("/api/product-image") === 0) {
      var enc = encodeURIComponent(src);
      var small = "/_vercel/image?url=" + enc + "&w=384&q=72";
      var large = "/_vercel/image?url=" + enc + "&w=640&q=72";
      return '<img src="' + esc(large) + '" srcset="' + esc(small) + ' 384w, ' + esc(large) + ' 640w" ' +
        'sizes="(max-width: 640px) 92vw, 360px"' + attrs +
        ' onerror="this.onerror=null;this.removeAttribute(\'srcset\');this.src=\'' + esc(src) + '\'">';
    }
    return '<img src="' + esc(src) + '"' + attrs + ">";
  }
  function normalizeWa(number) {
    var digits = String(number || "").replace(/\D/g, "");
    if (digits.length === 11 && digits.charAt(0) === "0") digits = "234" + digits.slice(1);
    else if (digits.length === 10 && /^[789]/.test(digits)) digits = "234" + digits;
    // Accept a full international number; anything missing or too short
    // falls back to the Surprise!! platform line.
    return digits.length >= 11 && digits.length <= 15 && digits.charAt(0) !== "0" ? digits : "";
  }
  function waLink(number, message) {
    var digits = normalizeWa(number) || DEFAULT_WA;
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
  }
  function vendorWaNumber(vendor) {
    return normalizeWa(vendor && vendor.whatsapp) || DEFAULT_WA;
  }
  function vendorMessage(vendor, body) {
    return (vendor ? VENDOR_GREETING : "Hello Surprise!!") + " " + body;
  }
  function validPrice(value) {
    if (value === null || value === undefined || value === "") return null;
    var n = Number(value);
    return isFinite(n) && n > 0 ? n : null;
  }
  function formatNaira(amount) {
    return "₦" + Number(amount).toLocaleString("en-NG");
  }
  function priceLabel(product) {
    var p = validPrice(product && product.price);
    return p === null ? "Get price on WhatsApp" : formatNaira(p);
  }
  // Total for a list of product objects: only when EVERY item is priced.
  function itemsPrice(items) {
    if (!items || !items.length) return null;
    var total = 0;
    for (var i = 0; i < items.length; i++) {
      var p = validPrice(items[i] && items[i].price);
      if (p === null) return null;
      total += p;
    }
    return total;
  }
  // Combo price rule: vendor-set combo price wins; else the sum of item
  // prices when every item is priced; else unknown (Get price on WhatsApp).
  // Prices are never invented.
  function comboPrice(data, combo) {
    var explicit = validPrice(combo && combo.price);
    if (explicit !== null) return explicit;
    var ids = (combo && combo.items) || [];
    if (!ids.length) return null;
    var items = ids.map(function (id) { return productById(data, id); });
    if (items.some(function (p) { return !p; })) return null;
    return itemsPrice(items);
  }
  function comboPriceLabel(data, combo) {
    var p = comboPrice(data, combo);
    return p === null ? "Get price on WhatsApp" : formatNaira(p);
  }
  function itemsPriceLabel(items) {
    var p = itemsPrice(items);
    return p === null ? "Get price on WhatsApp" : formatNaira(p);
  }
  // WhatsApp order line: known price stated plainly; unknown keeps the
  // existing please-send-me-the-price confirmation wording.
  function priceLine(price) {
    var p = validPrice(price);
    return p === null
      ? " Please send me the price and delivery details."
      : "\nPrice: NGN " + Number(p).toLocaleString("en-NG") + ". Please confirm delivery details.";
  }
  function vendorById(data, id) {
    return (data.vendors || []).filter(function (v) { return String(v.id) === String(id); })[0] || null;
  }
  function productById(data, id) {
    return (data.products || []).filter(function (p) { return String(p.id) === String(id); })[0] || null;
  }
  function approvedVendors(data) {
    return (data.vendors || []).filter(function (v) { return v.status === "approved"; });
  }
  function publicData(data) {
    var ok = {};
    approvedVendors(data).forEach(function (v) { ok[String(v.id)] = true; });
    return {
      vendors: approvedVendors(data),
      products: (data.products || []).filter(function (p) { return ok[String(p.vendorId)]; }),
      combos: (data.combos || []).filter(function (c) { return ok[String(c.vendorId)]; })
    };
  }

  // ---- Data loading: live API when configured, demo localStorage, else seed.
  // Stale-while-revalidate: render session cache instantly, then fetch
  // fresh catalogue data in background and notify page to rerender.
  // This prevents newly added vendor products hiding for 5 minutes.
  var cache = null;
  var DATA_CACHE_KEY = "surprise_public_data_v1";
  var DATA_CACHE_TTL = 5 * 60 * 1000;
  var DATA_REVALIDATE_AFTER = 15 * 1000;
  function demoDb() {
    try {
      var raw = localStorage.getItem(DEMO_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  // Cache lives in localStorage (not sessionStorage) so repeat
  // profile opens — including from WhatsApp's in-app browser, which
  // starts a fresh session — render instantly, then revalidate in
  // the background when older than DATA_REVALIDATE_AFTER.
  function cachedPublicData() {
    try {
      var raw = localStorage.getItem(DATA_CACHE_KEY) || sessionStorage.getItem(DATA_CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.at || Date.now() - parsed.at > DATA_CACHE_TTL) return null;
      return parsed.data ? parsed : null;
    } catch (e) { return null; }
  }
  function clearPublicDataCache() {
    cache = null;
    try { localStorage.removeItem(DATA_CACHE_KEY); } catch (e) {}
    try { sessionStorage.removeItem(DATA_CACHE_KEY); } catch (e) {}
  }
  function storePublicData(data) {
    cache = publicData(data || { vendors: [], products: [], combos: [] });
    try {
      localStorage.setItem(DATA_CACHE_KEY, JSON.stringify({ at: Date.now(), data: cache }));
    } catch (e) { /* private mode / quota */ }
    return cache;
  }
  function fetchPublicData(fresh) {
    var url = fresh ? "/api/data?fresh=" + Date.now() : "/api/data";
    // Never downgrade a good live catalogue to seed/demo data because one
    // background refresh failed: that hid real vendors (Profile not found)
    // and cached the seed for the whole session. Only live, configured
    // data is written to the session cache.
    function fallback() {
      if (cache && cache.vendors && cache.vendors.length) return cache;
      var sessionCached = cachedPublicData();
      if (sessionCached && sessionCached.data.vendors && sessionCached.data.vendors.length) {
        cache = sessionCached.data;
        return cache;
      }
      var demo = demoDb();
      return publicData(demo && demo.vendors ? demo : window.SEED);
    }
    // Poor connections must not leave a vendor page on "Loading"
    // forever: time each attempt out and retry once before fallback.
    function attempt(n) {
      var ctrl = ("AbortController" in window) ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 12000) : null;
      return fetch(url, { headers: { Accept: "application/json" }, cache: fresh ? "no-store" : "default",
        signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { if (timer) clearTimeout(timer); if (!r.ok) throw new Error("data"); return r.json(); })
        .catch(function (err) {
          if (timer) clearTimeout(timer);
          if (n < 1) return attempt(n + 1);
          throw err;
        });
    }
    function handleLive(live) {
      window.SURPRISE_CONFIGURED = !!(live && live.configured);
      if (live && live.configured && live.vendors && live.vendors.length &&
          ((live.products && live.products.length) || (live.combos && live.combos.length))) {
        return storePublicData(live);
      }
      return fallback();
    }
    // Vendor profile pages start this fetch from an inline script in
    // <head>, in parallel with CSS/JS downloads, instead of waiting
    // for DOMContentLoaded. Consume that promise when present.
    if (!fresh && window.__surpriseDataEarly) {
      var early = window.__surpriseDataEarly;
      window.__surpriseDataEarly = null;
      return early.then(handleLive, function () {
        return attempt(0).then(handleLive).catch(function () { return fallback(); });
      });
    }
    return attempt(0).then(handleLive).catch(function () { return fallback(); });
  }
  function loadData(options) {
    options = options || {};
    var forceFresh = options.fresh || /[?&]fresh=/.test(location.search);
    if (cache && !forceFresh) return Promise.resolve(cache);
    var sessionCached = forceFresh ? null : cachedPublicData();
    if (sessionCached) {
      cache = sessionCached.data;
      if (Date.now() - sessionCached.at > DATA_REVALIDATE_AFTER) {
        var before = JSON.stringify(cache);
        fetchPublicData(false).then(function (freshData) {
          if (JSON.stringify(freshData) !== before && options.onUpdate) options.onUpdate(freshData);
        }).catch(function () {});
      }
      return Promise.resolve(cache);
    }
    // Data was just fetched live: no second background fetch. The old
    // code re-fetched the whole catalogue 1.2s after every first
    // visit, competing with profile photos on slow connections.
    return fetchPublicData(forceFresh);
  }

  // ---- Chrome: header, footer, sticky bar
  var NAV = [
    ["index.html", "Home"], ["combos.html", "Combos"], ["shuffle.html", "Shuffle"], ["cards.html", "Cards"], ["shop.html", "Shop"],
    ["vendors.html", "Vendors"]
  ];
  var NAV_MORE = [
    ["send-card.html?occasion=new-year", "New Year", "fireworks"], ["landing.html", "Why Surprise!!", "sparkles"],
    ["how-it-works.html", "How it works", "compass"], ["dashboard.html", "Vendor dashboard", "store"]
  ];
  var NAV_ALL = NAV.concat(NAV_MORE);
  function currentPage() {
    var path = location.pathname.split("/").pop() || "index.html";
    if (location.pathname.indexOf("/vendors/") === 0) return "vendor.html";
    if (path === "landing") return "landing.html";
    if (path === "shuffle") return "shuffle.html";
    if (["send-card","send-card.html"].indexOf(path) !== -1) return "send-card.html";
    if (path === "cards") return "cards.html";
    if (path === "admin") return "admin.html";
    if (path === "reset-password") return "reset-password.html";
    if (path.indexOf("c/") === 0 || path === "card-view.html") return "card-view.html";
    return path;
  }
  function renderChrome() {
    var page = currentPage();
    var links = NAV.map(function (item) {
      return '<a href="/' + item[0] + '"' + ((item[0] === page || (page === "vendor.html" && item[0] === "vendors.html") || (page === "send-card.html" && item[0] === "cards.html")) ? ' class="active"' : "") + ">" + item[1] + "</a>";
    }).join("") +
      '<span class="nav-more"><button class="nav-more-btn" type="button" aria-expanded="false" aria-haspopup="true">More' +
      window.SurpriseIcons.icon("chevron-down") + '</button><span class="nav-submenu" role="menu">' +
      NAV_MORE.map(function (item) {
        return '<a role="menuitem" href="/' + item[0] + '"' + (item[0] === page ? ' class="active"' : "") + ">" +
          window.SurpriseIcons.icon(item[2]) + item[1] + "</a>";
      }).join("") + "</span></span>";
    var header = document.getElementById("site-header");
    if (header) {
      header.innerHTML =
        '<div class="wrap nav"><a class="logo" href="/index.html" aria-label="Surprise!! home"><img class="logo-img header-logo" src="/assets/logo-icon.svg?v=' + ASSET_V + '" alt="Surprise!!" width="28" height="40"></a>' +
        '<button class="menu-btn" id="menu-btn" aria-expanded="false" aria-label="Open menu">Menu</button>' +
        '<nav class="nav-links" id="nav-links">' + links + "</nav></div>";
      var btn = document.getElementById("menu-btn");
      var nav = document.getElementById("nav-links");
      btn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    var isHomePage = page === "index.html";
    var isCardPage = ["cards.html", "send-card.html", "card-view.html"].indexOf(page) !== -1;
    var isManagePage = page === "dashboard.html" || page === "admin.html";
    var isResetPage = page === "reset-password.html";
    var isVendorProfile = page === "vendor.html";
    var footer = document.getElementById("site-footer");
    if (footer && isCardPage) {
      footer.innerHTML =
        '<div class="wrap footer-grid">' +
        '<div><a class="logo" href="/index.html" aria-label="Surprise!! home"><img class="logo-img footer-logo" src="/assets/logo-horizontal.svg?v=' + ASSET_V + '" alt="Surprise!!" width="170" height="75" loading="lazy" decoding="async"></a>' +
        "<p>" + window.SurpriseIcons.icon("mail") + "Free cards. " + window.SurpriseIcons.icon("gift") + "Gift optional.</p></div>" +
        "<div><h3>Explore</h3>" + NAV_ALL.map(function (i) { return '<a href="/' + i[0] + '">' + i[1] + "</a>"; }).join("") + "</div>" +
        "<div><h3>Free cards</h3>" +
        '<a href="/cards">All cards</a><a href="/send-card?occasion=new-year">' + window.SurpriseIcons.icon("fireworks") + 'New Year</a><a href="/send-card?occasion=birthday">' + window.SurpriseIcons.icon("cake") + 'Birthday</a><a href="/cards#replies-inbox">' + window.SurpriseIcons.icon("inbox") + 'Replies</a></div>' +
        "<div><h3>" + window.SurpriseIcons.icon("gift") + "Optional gift</h3><p>Paid to vendor.</p>" +
        '<a class="btn btn-rose btn-small" href="/shuffle.html">Send a surprise</a></div>' +
        "</div>";
    } else if (footer && isManagePage) {
      footer.innerHTML =
        '<div class="wrap footer-grid">' +
        '<div><a class="logo" href="/index.html" aria-label="Surprise!! home"><img class="logo-img footer-logo" src="/assets/logo-horizontal.svg?v=' + ASSET_V + '" alt="Surprise!!" width="170" height="75" loading="lazy" decoding="async"></a>' +
        "<p>Your shop, products and prices in one place.</p></div>" +
        "<div><h3>Explore</h3>" + NAV_ALL.map(function (i) { return '<a href="/' + i[0] + '">' + i[1] + "</a>"; }).join("") + "</div>" +
        "<div><h3>Your shop</h3><p>Fresh prices and photos help gifters order with confidence.</p>" +
        '<a href="/vendors.html">View vendor pages</a><a href="/how-it-works.html">How it works</a></div>' +
        "<div><h3>Send a surprise</h3><p>See the shop the way a gifter sees it.</p>" +
        '<a class="btn btn-rose btn-small" href="/shuffle.html">Send a surprise</a></div>' +
        "</div>";
    } else if (footer && isResetPage) {
      footer.innerHTML =
        '<div class="wrap footer-grid">' +
        '<div><a class="logo" href="/index.html" aria-label="Surprise!! home"><img class="logo-img footer-logo" src="/assets/logo-horizontal.svg?v=' + ASSET_V + '" alt="Surprise!!" width="170" height="75" loading="lazy" decoding="async"></a>' +
        "<p>Back in, then send the surprise.</p></div>" +
        "<div><h3>Free cards</h3><p>Send a card with one private link.</p>" +
        '<a class="btn btn-rose btn-small" href="/send-card.html?occasion=new-year">Send a free card</a></div>' +
        "<div><h3>Your shop</h3><p>Manage products, combos and prices.</p>" +
        '<a href="/dashboard.html">Vendor dashboard</a><a href="/vendors.html">Browse vendors</a></div>' +
        "</div>";
    } else if (footer && isHomePage) {
      footer.innerHTML =
        '<div class="wrap footer-grid">' +
        '<div><a class="logo" href="/index.html" aria-label="Surprise!! home"><img class="logo-img footer-logo" src="/assets/logo-horizontal.svg?v=' + ASSET_V + '" alt="Surprise!!" width="170" height="75" loading="lazy" decoding="async"></a>' +
        "<p>Local vendors. Real surprises. Starting in Ado, growing nationwide.</p></div>" +
        "<div><h3>Explore</h3>" + NAV_ALL.map(function (i) { return '<a href="/' + i[0] + '">' + i[1] + "</a>"; }).join("") + "</div>" +
        "<div><h3>Our vendors</h3><p>Cakes, clothes, bags, perfumes and more.</p>" +
        '<a href="/vendors.html">Browse vendors</a><a href="/combos.html">Gift combos</a><a href="/shop.html">Shop gifts</a></div>' +
        "<div><h3>Send a surprise</h3><p>Combo, shuffle, or free card. Your pick.</p>" +
        '<a class="btn btn-rose btn-small" href="/shuffle.html">Shuffle a surprise</a></div>' +
        "</div>";
    } else if (footer) {
      footer.innerHTML =
        '<div class="wrap footer-grid">' +
        '<div><a class="logo" href="/index.html" aria-label="Surprise!! home"><img class="logo-img footer-logo" src="/assets/logo-horizontal.svg?v=' + ASSET_V + '" alt="Surprise!!" width="170" height="75" loading="lazy" decoding="async"></a>' +
        "<p>Pick it. A local vendor near your person delivers it.</p></div>" +
        "<div><h3>Explore</h3>" + NAV_ALL.map(function (i) { return '<a href="/' + i[0] + '">' + i[1] + "</a>"; }).join("") + "</div>" +
        "<div><h3>Sell with us</h3><p>Sell surprises in your city. Free founding shop page.</p>" +
        '<a href="/dashboard.html">Vendor dashboard</a><a href="/how-it-works.html">How it works</a></div>' +
        "<div><h3>Send a surprise</h3><p>Pick a vendor, combo or shuffle. Price and delivery confirmed before payment.</p>" +
        '<a class="btn btn-rose btn-small" href="/shuffle.html">Shuffle a surprise</a>' +
        '<a href="/vendors.html">Browse vendors</a></div>' +
        "</div>";
    }
    var bar = document.getElementById("sticky-bar");
    if (bar && (isManagePage || isResetPage || isVendorProfile)) {
      // Manage/reset need focus; vendor profile already has its own
      // contextual mini-bar with that vendor's order button.
      bar.innerHTML = "";
      bar.style.display = "none";
    } else if (bar && page === "send-card.html") {
      bar.innerHTML = '<div class="inner"><span class="label">' + window.SurpriseIcons.icon("mail") + 'Free card · gift optional</span>' +
        '<a class="btn btn-ghost" href="/cards.html">All cards</a>' +
        '<a class="btn btn-rose" href="#create-link-btn">Create free card</a></div>';
    } else if (bar && isCardPage) {
      bar.innerHTML = '<div class="inner"><span class="label">' + window.SurpriseIcons.icon("mail") + 'Free card · ' + window.SurpriseIcons.icon("gift") + 'gift optional</span>' +
        '<a class="btn btn-ghost" href="/vendors.html">Browse vendors</a>' +
        '<a class="btn btn-rose" href="/send-card.html?occasion=new-year">Send a free card</a></div>';
    } else if (bar && page === "vendors.html") {
      bar.innerHTML = '<div class="inner"><span class="label">Meet every shop.</span>' +
        '<a class="btn btn-ghost" href="/shuffle.html">Shuffle a surprise</a>' +
        '<a class="btn btn-rose" href="/combos.html">Send a surprise</a></div>';
    } else if (bar && page === "shuffle.html") {
      bar.innerHTML = '<div class="inner"><span class="label">Your shuffled mix.</span>' +
        '<a class="btn btn-ghost" href="/vendors.html">Browse vendors</a>' +
        '<a class="btn btn-wa" id="sticky-order-btn" href="#order-btn">Order this mix</a></div>';
    } else if (bar) {
      // Home, combos, shop, landing, how-it-works: browsing
      // pages get browsing CTAs. WhatsApp order buttons live only on a
      // specific combo, item or vendor.
      bar.innerHTML = '<div class="inner"><span class="label">Every vendor. One surprise.</span>' +
        '<a class="btn btn-ghost" href="/vendors.html">Browse vendors</a>' +
        '<a class="btn btn-rose" href="/shuffle.html">Send a surprise</a></div>';
    }
  }


  // ---- Vendor profiles
  var COVERS = ["rose", "plum", "gold", "olive"];
  function coverName(vendor) {
    if (vendor && COVERS.indexOf(vendor.cover) !== -1) return vendor.cover;
    var key = String((vendor && (vendor.slug || vendor.id || vendor.name)) || "vendor");
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    return COVERS[h % COVERS.length];
  }
  function vendorStats(data, vendor) {
    var products = (data.products || []).filter(function (p) { return String(p.vendorId) === String(vendor.id); });
    var combos = (data.combos || []).filter(function (c) { return String(c.vendorId) === String(vendor.id); });
    var cats = [];
    products.forEach(function (p) { if (p.category && cats.indexOf(p.category) === -1) cats.push(p.category); });
    return { products: products, combos: combos, categories: cats };
  }
  function vendorBio(data, vendor) {
    if (vendor.tagline) return vendor.tagline;
    if (vendor.description) return vendor.description;
    var cats = vendorStats(data, vendor).categories;
    if (cats.length) {
      var list = cats.slice(0, 4).map(function (c) { return c.toLowerCase(); }).join(", ");
      return list.charAt(0).toUpperCase() + list.slice(1) + " for birthday and special-occasion gift combos.";
    }
    return "Gift items and combos for birthdays and special occasions.";
  }
  function avatarHtml(vendor, cls) {
    return '<div class="avatar' + (cls ? " " + cls : "") + '" aria-hidden="true">' + esc(initials(vendor.name)) + "</div>";
  }
  function coverHtml(vendor) {
    return '<div class="profile-cover cover-' + coverName(vendor) + '" aria-hidden="true">' +
      '<img class="cover-logo" src="/assets/logo-icon.svg" alt=""></div>';
  }
  function foundingBadge() { return '<span class="badge-founding">Founding vendor</span>'; }
  function profileUrl(vendor) { return "/vendors/" + encodeURIComponent(vendor.slug || vendor.id); }
  // Shared links get mistyped around apostrophes (Fave's -> faves /
  // fave-s). Match slugs ignoring apostrophes and repeated dashes so
  // a slightly wrong link still opens the right shop.
  function normalizeSlug(value) {
    return String(value || "").toLowerCase().replace(/['’]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
  }
  function slugKey(value) {
    return normalizeSlug(value).replace(/-s-/g, "-").replace(/^([a-z]+)s-/, "$1-");
  }
  function vendorBySlug(data, slug) {
    var wanted = slugKey(slug);
    return (data.vendors || []).filter(function (v) {
      return v.slug === slug || String(v.id) === slug || slugKey(v.slug) === wanted;
    })[0] || null;
  }
  function vendorOrderLink(vendor) {
    return waLink(vendorWaNumber(vendor), vendorMessage(vendor, "I want to order from " + vendor.name +
      ". Please send me prices and delivery details.\nRecipient city/area: "));
  }

  // ---- Cards
  function comboCard(data, combo, opts) {
    var vendor = vendorById(data, combo.vendorId);
    var names = (combo.items || []).map(function (id) {
      var p = productById(data, id);
      return p ? p.name : null;
    }).filter(Boolean);
    if (!names.length && combo.itemNames) names = combo.itemNames;
    var number = vendorWaNumber(vendor);
    var msg = vendorMessage(vendor, "I want the " + combo.name + " combo" +
      (vendor ? " from " + vendor.name : "") + "." + priceLine(comboPrice(data, combo)) + "\nRecipient city/area: ");
    return '<article class="card"><div class="photo">' + cardImg(combo, combo.name + " gift combo", opts) +
      '<span class="tag">Combo</span></div><div class="card-body"><h3>' + esc(combo.name) + "</h3>" +
      (combo.description ? "<p>" + esc(combo.description) + "</p>" : "") +
      '<p class="items">' + esc(names.join(" + ")) + "</p>" +
      (vendor ? '<p class="vendor-meta">by <a href="' + profileUrl(vendor) + '">' + esc(vendor.name) + "</a></p>" : "") +
      '<div class="card-foot"><span class="price">' + esc(comboPrice(data, combo) === null ? "Price on request" : comboPriceLabel(data, combo)) + "</span>" +
      '<a class="btn btn-wa btn-small" href="' + waLink(number, msg) + '">Order</a></div></div></article>';
  }
  function productCard(data, product) {
    var vendor = vendorById(data, product.vendorId);
    var number = vendorWaNumber(vendor);
    var msg = vendorMessage(vendor, "I want the " + product.name +
      (vendor ? " from " + vendor.name : "") + "." + priceLine(product.price) + "\nRecipient city/area: ");
    return '<article class="card"><div class="photo">' + cardImg(product, product.name) +
      '<span class="tag">' + esc(product.category || "Gift item") + '</span></div><div class="card-body"><h3>' + esc(product.name) + "</h3>" +
      (vendor ? '<p class="vendor-meta">by <a href="' + profileUrl(vendor) + '">' + esc(vendor.name) + "</a></p>" : "") +
      '<div class="card-foot"><span class="price">' + esc(priceLabel(product)) + "</span>" +
      '<a class="btn btn-wa btn-small" href="' + waLink(number, msg) + '">Order</a></div></div></article>';
  }
  function vendorCard(data, vendor) {
    var st = vendorStats(data, vendor);
    return '<article class="card profile-card">' + coverHtml(vendor) +
      '<div class="card-body">' + avatarHtml(vendor, "small") +
      '<div class="profile-name"><h3>' + esc(vendor.name) + "</h3>" + foundingBadge() + "</div>" +
      '<p class="handle">@' + esc(vendor.slug || vendor.id) + "</p>" +
      '<p class="profile-bio">' + esc(vendorBio(data, vendor)) + "</p>" +
      '<p class="vendor-meta">' + esc([vendor.location || "Location: ask on WhatsApp",
        vendor.deliveryAreas ? "Delivers: " + vendor.deliveryAreas : "Delivery areas: ask on WhatsApp"].join(" · ")) + "</p>" +
      '<div class="profile-stats">' +
      '<span class="stat-item"><span class="num">' + st.products.length + '</span><span class="lbl">Products</span></span>' +
      '<span class="stat-item"><span class="num">' + st.combos.length + '</span><span class="lbl">Combos</span></span>' +
      '<span class="stat-item"><span class="num">' + st.categories.length + '</span><span class="lbl">Categories</span></span></div>' +
      '<div class="card-foot"><a class="btn btn-rose btn-small" href="' + profileUrl(vendor) + '">View shop</a>' +
      '<a class="btn btn-ghost btn-small" href="/shuffle.html">Shuffle a surprise</a></div></div></article>';
  }

  function initials(name) {
    return String(name || "?").split(/\s+/).filter(Boolean).slice(0, 2)
      .map(function (w) { return w.charAt(0).toUpperCase(); }).join("") || "?";
  }
  // Photo-free cards for the home page: all product photos live on the
  // vendor page, so home stays light and typographic.
  function comboTextCard(data, combo) {
    var vendor = vendorById(data, combo.vendorId);
    var names = (combo.items || []).map(function (id) {
      var p = productById(data, id);
      return p ? p.name : null;
    }).filter(Boolean);
    if (!names.length && combo.itemNames) names = combo.itemNames;
    var number = vendorWaNumber(vendor);
    var msg = vendorMessage(vendor, "I want the " + combo.name + " combo" +
      (vendor ? " from " + vendor.name : "") + "." + priceLine(comboPrice(data, combo)) + "\nRecipient city/area: ");
    return '<article class="card text-card"><div class="card-body">' +
      '<span class="tag-inline">Combo</span><h3>' + esc(combo.name) + "</h3>" +
      (combo.description ? "<p>" + esc(combo.description) + "</p>" : "") +
      '<p class="items">' + esc(names.join(" + ")) + "</p>" +
      (vendor ? '<p class="vendor-meta">by <a href="/vendors/' + encodeURIComponent(vendor.slug || vendor.id) + '">' + esc(vendor.name) + "</a> — see photos on the shop page</p>" : "") +
      '<div class="card-foot"><span class="price">' + esc(comboPrice(data, combo) === null ? "Price on request" : comboPriceLabel(data, combo)) + "</span>" +
      '<a class="btn btn-wa btn-small" href="' + waLink(number, msg) + '">Order</a></div></div></article>';
  }
  function vendorTextCard(data, vendor) {
    var st = vendorStats(data, vendor);
    return '<article class="card profile-card">' + coverHtml(vendor) +
      '<div class="card-body">' + avatarHtml(vendor, "small") +
      '<div class="profile-name"><h3>' + esc(vendor.name) + "</h3>" + foundingBadge() + "</div>" +
      '<p class="handle">@' + esc(vendor.slug || vendor.id) + "</p>" +
      '<p class="profile-bio">' + esc(vendorBio(data, vendor)) + "</p>" +
      '<p class="vendor-meta">' + esc([vendor.location || "Location: ask on WhatsApp",
        vendor.deliveryAreas ? "Delivers: " + vendor.deliveryAreas : "Delivery areas: ask on WhatsApp"].join(" · ")) + "</p>" +
      '<div class="profile-stats">' +
      '<span class="stat-item"><span class="num">' + st.products.length + '</span><span class="lbl">Products</span></span>' +
      '<span class="stat-item"><span class="num">' + st.combos.length + '</span><span class="lbl">Combos</span></span></div>' +
      '<div class="card-foot"><a class="btn btn-rose btn-small" href="' + profileUrl(vendor) + '">View shop</a>' +
      '<a class="btn btn-ghost btn-small" href="/shuffle.html">Shuffle a surprise</a></div></div></article>';
  }

  // ---- Homepage: every approved vendor, balanced fairly ----
  // Round-robin by vendor so a large catalogue never crowds out a new
  // shop. The starting vendor and each vendor's starting item rotate
  // by day, so the homepage refreshes without random reshuffling on
  // every render or background data update.
  function dayNumber() {
    var now = new Date();
    return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  }
  function rotate(list, offset) {
    if (!list.length) return list.slice();
    var start = ((offset % list.length) + list.length) % list.length;
    return list.slice(start).concat(list.slice(0, start));
  }
  function balancedByVendor(data, items, limit) {
    var vendors = rotate(approvedVendors(data), dayNumber());
    var queues = vendors.map(function (vendor, vendorIndex) {
      var own = (items || []).filter(function (item) {
        return String(item.vendorId) === String(vendor.id) && imgSrc(item);
      });
      // Prefer priced items for the first turn. Rotate priced and
      // unpriced segments separately so daily rotation cannot push
      // every priced gift behind unpriced ones.
      function hasPrice(item) {
        return Array.isArray(item.items)
          ? comboPrice(data, item) !== null
          : validPrice(item.price) !== null;
      }
      return rotate(own.filter(hasPrice), dayNumber() + vendorIndex)
        .concat(rotate(own.filter(function (item) { return !hasPrice(item); }), dayNumber() + vendorIndex));
    });
    var picked = [];
    var round = 0;
    while (picked.length < limit) {
      var added = false;
      for (var i = 0; i < queues.length && picked.length < limit; i++) {
        if (queues[i][round]) { picked.push(queues[i][round]); added = true; }
      }
      if (!added) break;
      round++;
    }
    return picked;
  }
  function vendorRepresentative(data, vendor) {
    var items = balancedByVendor(data, (data.products || []).concat(data.combos || []), 999)
      .filter(function (item) { return String(item.vendorId) === String(vendor.id); });
    return items[0] || null;
  }
  function homeHeroMosaic(data) {
    var products = balancedByVendor(data, data.products || [], 6);
    if (!products.length) return "";
    return products.map(function (product, index) {
      var vendor = vendorById(data, product.vendorId);
      return '<a class="hero-mosaic-item" href="' + profileUrl(vendor) + '">' +
        cardImg(product, product.name + " from " + vendor.name, { priority: index === 0 }) +
        '<span>' + esc(vendor.name) + '</span></a>';
    }).join("");
  }
  function homeVendorCard(data, vendor) {
    var st = vendorStats(data, vendor);
    var representative = vendorRepresentative(data, vendor);
    var image = representative ? imgSrc(representative) : "";
    return '<article class="card profile-card home-vendor-card">' +
      (image
        ? '<a class="home-vendor-photo" href="' + profileUrl(vendor) + '">' + cardImg(representative, "Gift from " + vendor.name) + "</a>"
        : coverHtml(vendor)) +
      '<div class="card-body">' + avatarHtml(vendor, "small") +
      '<div class="profile-name"><h3>' + esc(vendor.name) + "</h3>" + foundingBadge() + "</div>" +
      '<p class="handle">@' + esc(vendor.slug || vendor.id) + "</p>" +
      '<p class="profile-bio">' + esc(vendorBio(data, vendor)) + "</p>" +
      '<p class="vendor-meta">' + esc(vendor.location || "Location: ask the vendor") + "</p>" +
      '<p class="vendor-meta">' + esc(vendor.deliveryAreas ? "Delivers: " + vendor.deliveryAreas : "Delivery areas: ask the vendor") + "</p>" +
      '<div class="profile-stats">' +
      '<span class="stat-item"><span class="num">' + st.products.length + '</span><span class="lbl">Products</span></span>' +
      '<span class="stat-item"><span class="num">' + st.combos.length + '</span><span class="lbl">Combos</span></span>' +
      '<span class="stat-item"><span class="num">' + st.categories.length + '</span><span class="lbl">Categories</span></span></div>' +
      '<div class="card-foot"><a class="btn btn-rose btn-small" href="' + profileUrl(vendor) + '">View shop</a></div></div></article>';
  }
  function homeComboCard(data, combo) {
    var vendor = vendorById(data, combo.vendorId);
    var names = (combo.items || []).map(function (id) {
      var product = productById(data, id);
      return product ? product.name : null;
    }).filter(Boolean);
    if (!names.length && combo.itemNames) names = combo.itemNames;
    return '<article class="card home-feature-card"><a class="photo" href="' + profileUrl(vendor) + '">' +
      cardImg(combo, combo.name + " by " + vendor.name) +
      '<span class="tag">Combo</span></a><div class="card-body"><h3>' + esc(combo.name) + "</h3>" +
      (combo.description ? "<p>" + esc(combo.description) + "</p>" : "") +
      '<p class="items">' + esc(names.join(" + ")) + "</p>" +
      '<p class="vendor-meta">by <a href="' + profileUrl(vendor) + '">' + esc(vendor.name) + "</a></p>" +
      '<div class="card-foot"><span class="price">' + esc(comboPrice(data, combo) === null ? "Price on request" : comboPriceLabel(data, combo)) + "</span>" +
      '<a class="btn btn-ghost btn-small" href="' + profileUrl(vendor) + '">View shop</a></div></div></article>';
  }
  function homeProductCard(data, product) {
    var vendor = vendorById(data, product.vendorId);
    return '<article class="card home-feature-card"><a class="photo" href="' + profileUrl(vendor) + '">' +
      cardImg(product, product.name + " by " + vendor.name) +
      '<span class="tag">' + esc(product.category || "Gift item") + '</span></a><div class="card-body"><h3>' + esc(product.name) + "</h3>" +
      '<p class="vendor-meta">by <a href="' + profileUrl(vendor) + '">' + esc(vendor.name) + "</a></p>" +
      '<div class="card-foot"><span class="price">' + esc(validPrice(product.price) === null ? "Price on request" : priceLabel(product)) + "</span>" +
      '<a class="btn btn-ghost btn-small" href="' + profileUrl(vendor) + '">View shop</a></div></div></article>';
  }
  function emptyState(text) { return '<div class="empty">' + esc(text) + "</div>"; }

  window.Surprise = {
    esc: esc, imgSrc: imgSrc, waLink: waLink, priceLabel: priceLabel,
    validPrice: validPrice, formatNaira: formatNaira, itemsPrice: itemsPrice,
    comboPrice: comboPrice, comboPriceLabel: comboPriceLabel,
    itemsPriceLabel: itemsPriceLabel, priceLine: priceLine,
    vendorById: vendorById, productById: productById, loadData: loadData, clearPublicDataCache: clearPublicDataCache,
    comboCard: comboCard, productCard: productCard, vendorCard: vendorCard,
    comboTextCard: comboTextCard, vendorTextCard: vendorTextCard,
    approvedVendors: approvedVendors, balancedByVendor: balancedByVendor,
    homeHeroMosaic: homeHeroMosaic, homeVendorCard: homeVendorCard,
    homeComboCard: homeComboCard, homeProductCard: homeProductCard,
    emptyState: emptyState, initials: initials, vendorStats: vendorStats, vendorBio: vendorBio,
    coverName: coverName, avatarHtml: avatarHtml, coverHtml: coverHtml, foundingBadge: foundingBadge,
    profileUrl: profileUrl, vendorBySlug: vendorBySlug, normalizeSlug: normalizeSlug, vendorOrderLink: vendorOrderLink,
    vendorWaNumber: vendorWaNumber, vendorMessage: vendorMessage,
    VENDOR_GREETING: VENDOR_GREETING, DEFAULT_WA: DEFAULT_WA, DEMO_KEY: DEMO_KEY
  };

  document.addEventListener("DOMContentLoaded", renderChrome);
})();
