// Surprise!! Shuffle page: shuffle different types of surprises.
// Pools reference Licia Stores seed product ids, with keyword fallbacks so
// live/demo catalogues from other vendors still shuffle sensibly.
(function () {
  "use strict";

  var TYPES = [
    { id: "any", label: "Any surprise", icon: "gift", ids: null, keywords: [],
      names: ["Fate Decided", "The Lucky Mix", "Surprise Me Special", "Destiny Combo"] },
    { id: "her", label: "For Her", icon: "bouquet",
      ids: ["p01","p04","p05","p07","p09","p13","p15","p17","p26","p27","p28","p31","p32","p36","p39","p42"],
      keywords: ["handbag","crop","beanie","bracelet","scarf","tumbler","teddy","perfume"],
      names: ["Her Glow Mix", "Soft Girl Shuffle", "Pretty Little Surprise", "Her Birthday Glow"] },
    { id: "him", label: "For Him", icon: "cap",
      ids: ["p02","p03","p06","p10","p11","p12","p14","p21","p25","p30","p41"],
      keywords: ["pour homme","jersey","necklace","riggs","fogg","flask","beanie"],
      names: ["His Fresh Mix", "King Energy Combo", "For Him Shuffle", "Sharp Guy Surprise"] },
    { id: "birthday", label: "Birthday", icon: "cake",
      ids: ["p01","p07","p16","p17","p27","p32","p33","p34","p37","p38","p42","p44"],
      keywords: ["teddy","panda","handbag","perfume","tumbler","bracelet"],
      names: ["Birthday Blowout", "Cake Day Combo", "Happy Day Shuffle", "Birthday Royalty"] },
    { id: "selfcare", label: "Self-care", icon: "bath",
      ids: ["p08","p09","p13","p15","p18","p19","p22","p29","p40","p43"],
      keywords: ["dove","nivea","fan","heating","blender","spray"],
      names: ["Self-Care Reset", "Soft Life Combo", "Pamper Shuffle", "Gentle Day Surprise"] },
    { id: "tech", label: "Tech lover", icon: "headphones",
      ids: ["p16","p18","p21","p23","p24","p27","p29","p41"],
      keywords: ["smartwatch","ring light","fan","flask","tumbler","sunglasses"],
      names: ["Tech Lover Mix", "Gadget Shuffle", "Creator Combo", "Smart Surprise"] },
    { id: "travel", label: "Travel", icon: "suitcase",
      ids: ["p18","p21","p27","p35","p39","p40","p41","p43"],
      keywords: ["luggage","sunglasses","flask","blender","fan","handbag"],
      names: ["Travel Ready Mix", "Trip Mode Combo", "Wander Shuffle", "Jet-Set Surprise"] },
    { id: "biglove", label: "Big love", icon: "heart",
      ids: ["p07","p32","p33","p34","p37","p38","p39","p44"],
      keywords: ["giant","teddy","panda","handbag","perfume"],
      names: ["Big Love Mix", "Grand Gesture Combo", "All My Heart Shuffle", "Go Big Surprise"] },
    { id: "sweet", label: "Sweet & simple", icon: "candy",
      ids: ["p01","p03","p09","p19","p20","p28","p42","p44"],
      keywords: ["teddy","bracelet","beanie","spray","patches","fan"],
      names: ["Sweet & Simple Mix", "Little Things Combo", "Cute Shuffle", "Small Sweet Surprise"] }
  ];

  function typeById(id) {
    return TYPES.filter(function (t) { return t.id === id; })[0] || TYPES[0];
  }
  function poolFor(type, products) {
    var all = (products || []).slice();
    if (!type.ids) return all;
    var pool = all.filter(function (p) { return type.ids.indexOf(String(p.id)) !== -1; });
    if (pool.length < 4) {
      var extra = all.filter(function (p) {
        if (pool.indexOf(p) !== -1) return false;
        var hay = (String(p.name || "") + " " + String(p.category || "")).toLowerCase();
        return type.keywords.some(function (k) { return hay.indexOf(k) !== -1; });
      });
      pool = pool.concat(extra);
    }
    if (pool.length < 4) pool = pool.concat(all.filter(function (p) { return pool.indexOf(p) === -1; }));
    return pool;
  }
  function pickDistinct(pool, count, excludeIds, rng) {
    rng = rng || Math.random;
    var avail = pool.filter(function (p) { return (excludeIds || []).indexOf(String(p.id)) === -1; });
    var picked = [];
    while (picked.length < count && avail.length) {
      picked.push(avail.splice(Math.floor(rng() * avail.length), 1)[0]);
    }
    return picked;
  }
  // Shuffle a combo: locked items stay, the rest are re-picked distinct.
  function shuffleCombo(type, products, locked, rng) {
    rng = rng || Math.random;
    var keep = (locked || []).slice(0, 4);
    var target = Math.max(keep.length, 3 + Math.floor(rng() * 2)); // 3-4 items
    var pool = poolFor(type, products);
    var fresh = pickDistinct(pool, target - keep.length,
      keep.map(function (p) { return String(p.id); }), rng);
    var items = keep.concat(fresh);
    if (items.length < 3) { // tiny catalogue safety net
      items = items.concat(pickDistinct(products || [], 3 - items.length,
        items.map(function (p) { return String(p.id); }), rng));
    }
    return items;
  }
  function comboName(type, rng) {
    rng = rng || Math.random;
    return type.names[Math.floor(rng() * type.names.length)];
  }

  var logic = { TYPES: TYPES, typeById: typeById, poolFor: poolFor, shuffleCombo: shuffleCombo, comboName: comboName };
  if (typeof window !== "undefined") window.ShuffleLogic = logic;
  if (typeof module !== "undefined" && module.exports) module.exports = logic;
  if (typeof document === "undefined") return;

  document.addEventListener("DOMContentLoaded", function () {
    var S = window.Surprise;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var chipsEl = document.getElementById("type-chips");
    var slotsEl = document.getElementById("slots");
    var nameEl = document.getElementById("combo-name");
    var typeLabelEl = document.getElementById("combo-type-label");
    var vendorEl = document.getElementById("combo-vendor");
    var orderBtn = document.getElementById("order-btn");
    var priceEl = document.getElementById("combo-price");
    var shuffleBtn = document.getElementById("shuffle-btn");
    var copyBtn = document.getElementById("copy-btn");
    var noteEl = document.getElementById("shuffle-note");
    var confettiEl = document.getElementById("confetti-layer");

    var data = null;
    var currentType = TYPES[0];
    var currentItems = [];
    var lockedIds = {};
    var currentName = "";
    var busy = false;

    chipsEl.innerHTML = TYPES.map(function (t) {
      return '<button type="button" role="tab" class="type-chip' + (t.id === "any" ? " active" : "") +
        '" data-type="' + t.id + '" aria-selected="' + (t.id === "any") + '">' +
        '<span class="chip-icon" aria-hidden="true">' + window.SurpriseIcons.icon(t.icon) + "</span>" + S.esc(t.label) + "</button>";
    }).join("");
    chipsEl.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".type-chip") : null;
      if (!btn || busy) return;
      currentType = typeById(btn.getAttribute("data-type"));
      lockedIds = {};
      Array.prototype.forEach.call(chipsEl.children, function (c) {
        var on = c === btn;
        c.classList.toggle("active", on);
        c.setAttribute("aria-selected", on ? "true" : "false");
      });
      runShuffle();
    });

    function lockedItems() {
      return currentItems.filter(function (p) { return lockedIds[String(p.id)]; });
    }
    function vendorOf(items) {
      return items.length ? S.vendorById(data, items[0].vendorId) : null;
    }
    function comboText() {
      var vendor = vendorOf(currentItems);
      return currentName + " (" + currentType.label + ")" +
        (vendor ? " by " + vendor.name : "") + ": " +
        currentItems.map(function (p) { return p.name; }).join(" + ") +
        " (" + S.itemsPriceLabel(currentItems) + ") — shuffled on Surprise!!";
    }
    function updateOrder() {
      var vendor = vendorOf(currentItems);
      var msg = S.vendorMessage(vendor, "I shuffled a " + currentType.label + " surprise" +
        (vendor ? " from " + vendor.name : "") + " called \"" + currentName + "\": " +
        currentItems.map(function (p) { return p.name; }).join(" + ") +
        "." + S.priceLine(S.itemsPrice(currentItems)) + "\nRecipient city/area: ");
      if (priceEl) priceEl.textContent = S.itemsPriceLabel(currentItems);
      orderBtn.href = S.waLink(S.vendorWaNumber(vendor), msg);
      var stickyOrder = document.getElementById("sticky-order-btn");
      if (stickyOrder) { stickyOrder.href = orderBtn.href; stickyOrder.target = "_blank"; stickyOrder.rel = "noopener"; }
      vendorEl.innerHTML = vendor
        ? 'by <a href="/vendors/' + encodeURIComponent(vendor.slug || vendor.id) + '"><strong>' + S.esc(vendor.name) + "</strong></a> · " + currentItems.length + " items"
        : currentItems.length + " items";
    }
    function slotHtml(p, i, cycling) {
      var locked = !!lockedIds[String(p.id)];
      return '<article class="slot' + (cycling ? " cycling" : " reveal") + (locked ? " locked" : "") +
        '" style="animation-delay:' + (i * 0.12) + 's">' +
        '<div class="slot-photo"><img src="' + S.esc(S.imgSrc(p)) + '" alt="' + S.esc(p.name) + '">' +
        (locked ? '<span class="locked-tag">Locked</span>' : "") + "</div>" +
        '<div class="slot-body"><span class="cat">' + S.esc(p.category || "Gift item") + "</span>" +
        "<h3>" + S.esc(p.name) + "</h3>" +
        '<button type="button" class="lock-btn" data-lock="' + S.esc(String(p.id)) + '" aria-pressed="' + locked + '" aria-label="' + (locked ? "Locked. Tap to unlock this item" : "Lock this item") + '">' +
        (locked ? window.SurpriseIcons.icon("lock") + "Locked" : window.SurpriseIcons.icon("unlock") + "Lock item") + "</button></div></article>";
    }
    function render(items, cycling) {
      slotsEl.innerHTML = items.map(function (p, i) { return slotHtml(p, i, cycling); }).join("");
    }
    slotsEl.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-lock]") : null;
      if (!btn || busy) return;
      var id = btn.getAttribute("data-lock");
      if (lockedIds[id]) delete lockedIds[id]; else lockedIds[id] = true;
      render(currentItems, false);
      noteEl.textContent = lockedItems().length
        ? lockedItems().length + " item(s) locked. Shuffle again and only the rest will change."
        : "Prices are confirmed on WhatsApp before you pay. Tap the lock on any item to keep it while you shuffle the rest.";
    });

    function confettiBurst() {
      if (reduced) return;
      var colours = ["#C4577A", "#C9A24B", "#2B1B2E", "#A83E63", "#F6DDE6"];
      var html = "";
      for (var i = 0; i < 42; i++) {
        html += '<span class="confetti" style="left:' + Math.random() * 100 + "%;background:" +
          colours[i % colours.length] + ";animation-delay:" + (Math.random() * 0.35) +
          "s;transform:rotate(" + Math.random() * 360 + 'deg)"></span>';
      }
      confettiEl.innerHTML = html;
      setTimeout(function () { confettiEl.innerHTML = ""; }, 2200);
    }

    function reveal(items) {
      currentItems = items;
      currentName = comboName(currentType);
      typeLabelEl.innerHTML = window.SurpriseIcons.icon(currentType.icon) + currentType.label;
      nameEl.textContent = currentName;
      render(items, false);
      updateOrder();
      confettiBurst();
    }
    function runShuffle() {
      if (!data || busy) return;
      var keep = lockedItems();
      var finalItems = shuffleCombo(currentType, data.products, keep);
      if (reduced || !finalItems.length) { reveal(finalItems); return; }
      busy = true;
      shuffleBtn.disabled = true;
      shuffleBtn.querySelector(".btn-label").textContent = "Shuffling…";
      nameEl.textContent = "Shuffling your surprise…";
      var pool = poolFor(currentType, data.products);
      var ticks = 0;
      var timer = setInterval(function () {
        ticks++;
        var cycling = finalItems.map(function (p) {
          if (lockedIds[String(p.id)]) return p;
          return pool[Math.floor(Math.random() * pool.length)] || p;
        });
        render(cycling, true);
        if (ticks >= 9) {
          clearInterval(timer);
          busy = false;
          shuffleBtn.disabled = false;
          shuffleBtn.querySelector(".btn-label").innerHTML = window.SurpriseIcons.icon("sparkles") + "Shuffle again";
          reveal(finalItems);
        }
      }, 95);
    }
    shuffleBtn.addEventListener("click", runShuffle);
    copyBtn.addEventListener("click", function () {
      var text = comboText();
      function done() { copyBtn.textContent = "Copied!"; setTimeout(function () { copyBtn.textContent = "Copy combo"; }, 1800); }
      if (navigator.share) {
        navigator.share({ title: "My Surprise!! shuffle", text: text }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {});
      } else {
        var ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });

    S.loadData().then(function (loaded) {
      data = loaded;
      document.getElementById("ready-combos").innerHTML =
        data.combos.map(function (c) { return S.comboCard(data, c); }).join("") ||
        S.emptyState("Ready-made combos are coming soon.");
      reveal(shuffleCombo(currentType, data.products, []));
    });
  });
})();
