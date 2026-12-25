// Christmas Surprise Week: curated combos from Licia Stores products + snow.
(function () {
  "use strict";
  var COMBOS = [
    { name: "Christmas Glow", desc: "A soft, pretty Christmas surprise for her.", keys: ["p34", "p32", "p07", "p01"] },
    { name: "Merry For Him", desc: "Sharp picks he will actually use, wrapped for Christmas.", keys: ["p06", "p02", "p41", "p30"] },
    { name: "Cozy Christmas", desc: "Warm, cute and camera-ready for the holidays.", keys: ["p25", "p26", "p17", "p20"] },
    { name: "Big Christmas Love", desc: "Go big this Christmas, even from far away.", keys: ["p37", "p39", "p07"] },
    { name: "Christmas Tech Treat", desc: "For the gadget person in your life.", keys: ["p23", "p24", "p21"] },
    { name: "Sweet Christmas", desc: "Small, sweet and thoughtful.", keys: ["p42", "p09", "p01", "p28"] }
  ];

  function findProduct(data, key) {
    var byKey = (data.products || []).filter(function (p) { return p.imageKey === key; })[0];
    if (byKey) return byKey;
    var seed = (window.SEED && window.SEED.products || []).filter(function (p) { return p.imageKey === key; })[0];
    return seed || null;
  }

  function renderCombos(data) {
    var S = window.Surprise;
    var vendor = (data.vendors || []).filter(function (v) { return v.slug === "licia-stores"; })[0] || (data.vendors || [])[0] || null;
    var number = vendor && vendor.whatsapp ? vendor.whatsapp : S.DEFAULT_WA;
    var grid = document.getElementById("xmas-combo-grid");
    if (!grid) return;
    grid.innerHTML = COMBOS.map(function (combo) {
      var items = combo.keys.map(function (k) { return findProduct(data, k); }).filter(Boolean);
      var names = items.map(function (p) { return p.name; });
      var hero = items[0] || {};
      var total = S.itemsPrice(items);
      var msg = "Hello Surprise!! I want the " + combo.name + " Christmas combo" +
        (vendor ? " from " + vendor.name : "") + " (" + names.join(" + ") + ")." +
        "\nMessage inside: Merry Christmas!" +
        (total === null
          ? "\nPlease send me the price and confirm the delivery date and area."
          : "\nPrice: NGN " + Number(total).toLocaleString("en-NG") + ". Please confirm the delivery date and area.") +
        "\nRecipient city/area: ";
      return '<article class="card xmas-card"><div class="photo"><img src="' + S.esc(S.imgSrc(hero)) + '" alt="' + S.esc(combo.name) + ' Christmas gift combo" loading="lazy">' +
        '<span class="tag">Christmas</span></div><div class="card-body"><h3>' + S.esc(combo.name) + "</h3>" +
        "<p>" + S.esc(combo.desc) + "</p>" +
        '<p class="items">' + S.esc(names.join(" + ")) + "</p>" +
        (vendor ? '<p class="vendor-meta">by <a href="/vendors/' + encodeURIComponent(vendor.slug || vendor.id) + '">' + S.esc(vendor.name) + "</a></p>" : "") +
        '<div class="card-foot"><span class="price">' + S.esc(S.itemsPriceLabel(items)) + "</span>" +
        '<a class="btn btn-wa btn-small" href="' + S.waLink(number, msg) + '">Order</a></div></div></article>';
    }).join("");
  }

  function snow() {
    var canvas = document.getElementById("xmas-snow");
    if (!canvas || !canvas.getContext) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var ctx = canvas.getContext("2d");
    var flakes = [];
    var running = true;
    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);
    var count = Math.min(90, Math.floor(canvas.width / 12));
    for (var i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1 + Math.random() * 2.6,
        s: 0.35 + Math.random() * 0.9,
        drift: Math.random() * Math.PI * 2
      });
    }
    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(196,87,122,0.35)";
      flakes.forEach(function (f, idx) {
        f.y += f.s;
        f.drift += 0.01;
        f.x += Math.sin(f.drift) * 0.4;
        if (f.y > canvas.height + 4) { f.y = -4; f.x = Math.random() * canvas.width; }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = idx % 3 === 0 ? "rgba(201,162,75,0.5)" : "rgba(196,87,122,0.35)";
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        var visible = entries[0].isIntersecting;
        if (visible && !running) { running = true; tick(); }
        if (!visible) running = false;
      }).observe(canvas);
    }
    tick();
  }

  document.addEventListener("DOMContentLoaded", function () {
    snow();
    var copyBtn = document.getElementById("xmas-copy");
    var status = document.getElementById("xmas-copy-status");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var url = "https://usesurprise.cv/christmas";
        function done() { if (status) status.textContent = "Link copied: " + url; }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done).catch(function () {
            if (status) status.textContent = url;
          });
        } else if (status) {
          status.textContent = url;
        }
      });
    }
    if (window.Surprise && window.Surprise.loadData) {
      window.Surprise.loadData().then(renderCombos).catch(function () {
        renderCombos(window.SEED || { vendors: [], products: [] });
      });
    }
  });
})();
