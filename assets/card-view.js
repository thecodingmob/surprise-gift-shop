// Surprise!! recipient card view: /c/<slug> shows only the card.
// Envelope tap opens it, flip reads the inside message. All card text
// is rendered with textContent, never as HTML.
(function () {
  "use strict";
  var L = window.CardsLogic;
  var $ = function (id) { return document.getElementById(id); };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var flipped = false;

  function slugFromLocation() {
    var params = new URLSearchParams(location.search);
    if (params.get("slug")) return params.get("slug");
    var match = location.pathname.match(/\/c\/([A-Za-z0-9]{8,12})\/?$/);
    return match ? match[1] : "";
  }

  function paletteFor(name) {
    if (!L) return { bg: "#0F5132", bg2: "#1E7A4C", ink: "#FFFFFF", soft: "#EAF7EE", accent: "#FFD166", pill: "rgba(255,255,255,.16)" };
    var idx = L.PALETTE_NAMES.indexOf(name);
    return L.PALETTES[idx === -1 ? 0 : idx];
  }
  function groupLabel(id) {
    return L ? L.groupById(id).label : "someone special";
  }

  function showStatus(html) {
    var el = $("view-status");
    el.innerHTML = html;
    el.hidden = false;
  }

  function renderCard(card) {
    var palette = paletteFor(card.palette);
    if (L && L.applyPalette) L.applyPalette($("view-card-flip"), palette);
    $("view-card-motif").textContent = card.motif || "🎄";
    $("view-card-occasion").textContent = "Christmas card · for " + groupLabel(card.group);
    $("view-card-headline").textContent = card.headline;
    $("view-card-to").textContent = card.recipientName ? "For " + card.recipientName : "For you";
    $("view-inside-headline").textContent = card.headline;
    $("view-card-message").textContent = card.message;
    $("view-card-from").textContent = card.senderName
      ? "With love, " + card.senderName
      : "With love, via Surprise!!";
    document.title = "A Christmas Card For " + (card.recipientName || "You") + " — Surprise!!";

    $("envelope-title").textContent = card.recipientName
      ? "A Christmas card for " + card.recipientName
      : "A Christmas card for you";
    $("envelope-sub").textContent = card.senderName
      ? card.senderName + " made this for you on Surprise!!"
      : "Someone made this for you on Surprise!!";
    $("view-status").hidden = true;
    $("envelope").hidden = false;
  }

  function flip() {
    flipped = !flipped;
    $("view-card-flip").classList.toggle("flipped", flipped);
    $("view-flip-btn").textContent = flipped ? "See card front" : "Read inside 💌";
  }

  function snow() {
    var canvas = $("view-snow");
    var conn = navigator.connection || {};
    if (!canvas || reduced || conn.saveData || /2g/.test(conn.effectiveType || "")) return;
    var ctx = canvas.getContext("2d");
    var flakes = [];
    function size() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      canvas.style.position = "fixed";
      canvas.style.inset = "0";
    }
    size();
    window.addEventListener("resize", size);
    for (var i = 0; i < 36; i++) {
      flakes.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.6, s: 0.0007 + Math.random() * 0.0016, drift: Math.random() * Math.PI * 2 });
    }
    (function tick() {
      if (document.hidden) { requestAnimationFrame(tick); return; }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(255,255,255,.75)";
      flakes.forEach(function (f) {
        f.y += f.s;
        f.drift += 0.008;
        if (f.y > 1) { f.y = -0.02; f.x = Math.random(); }
        ctx.beginPath();
        ctx.arc((f.x + Math.sin(f.drift) * 0.01) * canvas.width, f.y * canvas.height, f.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(tick);
    })();
  }

  document.addEventListener("DOMContentLoaded", function () {
    snow();
    var slug = slugFromLocation();
    if (!slug) {
      showStatus("This card link does not look complete.<br><a href=\"/send-christmas-card\">Create your own Christmas card</a>");
      return;
    }
    // Count each recipient once per browser session: refreshes and
    // reopens in the same session do not write to the database again.
    var countView = true;
    try {
      var seenKey = "surprise_card_seen_" + slug;
      if (sessionStorage.getItem(seenKey)) countView = false;
      else sessionStorage.setItem(seenKey, "1");
    } catch (e) { /* private mode: count normally */ }
    fetch("/api/cards?slug=" + encodeURIComponent(slug) + (countView ? "" : "&count=0"),
      { headers: { Accept: "application/json" } })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (body) {
          if (!r.ok) {
            if (body.code === "cards_setup_pending") {
              throw new Error("setup");
            }
            throw new Error("notfound");
          }
          return body.card;
        });
      })
      .then(renderCard)
      .catch(function (err) {
        if (err.message === "setup") {
          showStatus("Christmas cards are being set up right now. Please open this link again soon.<br><a href=\"/christmas\">See Christmas surprises</a>");
        } else {
          showStatus("We could not find this card. The link may be incomplete.<br><a href=\"/send-christmas-card\">Create your own Christmas card</a>");
        }
      });

    $("envelope").addEventListener("click", function () {
      $("envelope").hidden = true;
      var wrap = $("card-wrap");
      wrap.hidden = false;
      wrap.classList.add("reveal");
    });
    $("view-flip-btn").addEventListener("click", flip);
    $("view-card-flip").addEventListener("click", flip);
    $("view-card-flip").addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    });
  });
})();
