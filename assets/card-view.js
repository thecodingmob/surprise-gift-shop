// Surprise!! recipient card view: /c/<slug> shows only the card.
// Envelope tap opens it, flip reads the inside message. All card text
// is rendered with textContent, never as HTML.
(function () {
  "use strict";
  var L = window.CardsLogic;
  var $ = function (id) { return document.getElementById(id); };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var flipped = false;
  var currentCard = null;
  var currentSlug = "";
  var viewerFlags = {};
  var selectedReaction = "love";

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
  function isGroupCard(card) { return !!(L && card && L.isWhatsAppGroup(card.group)); }
  function occasionLabel(card) {
    return L ? L.occasionById(card && card.occasion).label : "Surprise";
  }

  function showStatus(html) {
    var el = $("view-status");
    el.innerHTML = html;
    el.hidden = false;
  }

  function renderCard(card) {
    currentCard = card;
    var palette = paletteFor(card.palette);
    if (L && L.applyPalette) L.applyPalette($("view-card-flip"), palette);
    $("view-card-motif").innerHTML = window.SurpriseIcons.motifIcon(card.motif || (card.occasion === "boxing-day" ? "gift" : card.occasion === "christmas" ? "tree" : "gift"));
    $("view-card-occasion").textContent = occasionLabel(card) + " card" + (card.tone && L ? " · " + L.toneById(card.tone).label : "") + " · for " + groupLabel(card.group);
    $("view-card-headline").textContent = card.headline;
    $("view-card-to").textContent = card.recipientName ? "For " + card.recipientName : "For you";
    $("view-inside-headline").textContent = card.headline;
    $("view-card-message").textContent = card.message;
    $("view-card-memory").hidden = !card.memoryLine;
    if ($("view-memory-display-label")) $("view-memory-display-label").textContent = isGroupCard(card) ? "A memory this group shares" : "A memory only we know";
    $("view-memory-text").textContent = card.memoryLine ? "\u201C" + card.memoryLine + "\u201D" : "";
    var dateText = L ? L.formatCardDate(card.createdAt) : "";
    $("view-card-date").textContent = dateText;
    $("view-inside-date").textContent = dateText;
    $("view-postmark").innerHTML = "Surprise!!<br>" + dateText;
    updateSaveButton();
    setupReaction(currentCard);
    $("view-card-from").textContent = card.senderName
      ? "With love, " + card.senderName
      : "With love, via Surprise!!";
    document.title = "A " + occasionLabel(card) + " Card For " + (card.recipientName || "You") + " — Surprise!!";

    $("envelope-title").textContent = card.recipientName
      ? "A " + occasionLabel(card) + " card for " + card.recipientName
      : "A " + occasionLabel(card) + " card for you";
    $("envelope-sub").textContent = isGroupCard(card)
      ? (card.senderName ? card.senderName + " made this for your WhatsApp group on Surprise!!" : "Someone made this for your WhatsApp group on Surprise!!")
      : (card.senderName
        ? card.senderName + " made this for you on Surprise!!"
        : "Someone made this for you on Surprise!!");
    $("view-status").hidden = true;
    $("envelope").hidden = false;
  }



  function jwtExpiry(tokenValue) {
    try {
      var part = String(tokenValue || "").split(".")[1];
      if (!part) return 0;
      var payload = JSON.parse(atob(part.replace(/-/g, "+").replace(/_/g, "/")));
      return payload.exp ? Number(payload.exp) * 1000 : 0;
    } catch (e) { return 0; }
  }
  function storedSession(key) {
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { return null; }
  }
  // Refresh a stored session if its access token is expired or about
  // to expire, so admin/sender previews are still recognised (and
  // never counted) hours or days after login.
  function freshStoredToken(key, endpoint, context) {
    // Serialize with other tabs and re-read storage inside the lock,
    // so a rotated refresh token is never replayed by a stale tab.
    if (navigator.locks && navigator.locks.request) {
      return navigator.locks.request("surprise-refresh-" + key, function () {
        return freshStoredTokenInner(key, endpoint, context);
      }).catch(function () { return freshStoredTokenInner(key, endpoint, context); });
    }
    return freshStoredTokenInner(key, endpoint, context);
  }
  function freshStoredTokenInner(key, endpoint, context) {
    var stored = storedSession(key);
    if (!stored || !stored.token || stored.token === "demo") return Promise.resolve("");
    var exp = Number(stored.expiresAt || 0) || jwtExpiry(stored.token);
    if (exp && exp - Date.now() > 5 * 60 * 1000) return Promise.resolve(stored.token);
    if (!stored.refreshToken) {
      return Promise.resolve(exp && exp <= Date.now() ? "" : stored.token);
    }
    var payload = { action: "refresh", refreshToken: stored.refreshToken };
    if (context) payload.context = context;
    return fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok || !body.token) return exp && exp <= Date.now() ? "" : stored.token;
        if (key === "surprise_card_session") {
          stored.token = body.token;
          stored.refreshToken = body.refreshToken || stored.refreshToken;
          stored.expiresAt = body.expiresAt || 0;
          if (body.user) stored.user = body.user;
        } else {
          stored = Object.assign({}, stored, body.user, {
            token: body.token,
            refreshToken: body.refreshToken || stored.refreshToken,
            expiresAt: body.expiresAt || 0
          });
        }
        try { localStorage.setItem(key, JSON.stringify(stored)); } catch (e) {}
        return body.token;
      });
    }).catch(function () {
      return exp && exp <= Date.now() ? "" : stored.token;
    });
  }
  function authToken() {
    // Admin dashboard session first (admin preview must never count),
    // then the free card account session (sender preview).
    var dash = storedSession("surprise_session_v1");
    return freshStoredToken("surprise_session_v1", "/api/auth",
      dash && dash.role === "admin" ? "admin" : "vendor")
      .then(function (dashToken) {
        if (dashToken) return dashToken;
        return freshStoredToken("surprise_card_session", "/api/card-auth", "");
      });
  }
  function reactionKey() { return "surprise_card_reaction_" + currentSlug; }
  function setupReaction(card) {
    var panel = $("reaction-panel");
    var note = $("view-preview-note");
    if (viewerFlags.viewerIsAdmin || viewerFlags.viewerIsSender) {
      panel.hidden = true;
      note.hidden = false;
      note.textContent = viewerFlags.viewerIsAdmin
        ? "Admin preview · this open is not counted or shown to the sender"
        : "Your preview · this open is not counted";
      return;
    }
    note.hidden = true;
    $("reaction-title").textContent = isGroupCard(card)
      ? "Reply to " + (card.senderName || "the sender")
      : (card.senderName
        ? "Let " + card.senderName + " know you loved it"
        : "Let them know you loved it");
    if ($("reaction-name-label")) $("reaction-name-label").innerHTML = isGroupCard(card)
      ? "Your name <span>(every member can reply)</span>"
      : "Your name <span>(optional)</span>";
    $("reaction-name").placeholder = isGroupCard(card) ? "e.g. Adaeze" : "";
    if (!$("reaction-name").value && !isGroupCard(card)) $("reaction-name").value = card.recipientName || "";
    try {
      var saved = JSON.parse(localStorage.getItem(reactionKey()) || "null");
      if (saved) {
        selectedReaction = window.SurpriseIcons.normalizeReaction(saved.reaction) || selectedReaction;
        $("reaction-name").value = saved.name || $("reaction-name").value;
        $("reaction-send").textContent = "Send another reply";
        $("reaction-status").textContent = "Reply sent (" + window.SurpriseIcons.reactionLabel(selectedReaction) + "). Another person can reply too.";
      }
    } catch (e) {}
    syncReactionChoices();
    updateReactionCount();
  }
  function syncReactionChoices() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-reaction]"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-reaction") === selectedReaction ? "true" : "false");
    });
  }
  function updateReactionCount() {
    $("reaction-count").textContent = String($("reaction-reply").value.length);
  }
  function sendReaction() {
    var btn = $("reaction-send");
    var payload = {
      slug: currentSlug, reaction: selectedReaction,
      name: $("reaction-name").value.trim(),
      reply: $("reaction-reply").value.trim()
    };
    btn.disabled = true;
    var previousStatus = $("reaction-status").textContent;
    /* Optimistic: show success instantly, roll back on failure. */
    $("reaction-status").textContent = "Sent (" + window.SurpriseIcons.reactionLabel(payload.reaction) + ").";
    if (window.SurpriseUX) { window.SurpriseUX.pulse(btn); window.SurpriseUX.decode($("reaction-status")); }
    authToken().then(function (token) {
      var headers = { "Content-Type": "application/json", Accept: "application/json" };
      if (token) headers.Authorization = "Bearer " + token;
      return fetch("/api/cards?action=react", { method: "POST", headers: headers, body: JSON.stringify(payload) });
    })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (body) {
          if (!r.ok) throw body;
          return body;
        });
      })
      .then(function () {
        try { localStorage.setItem(reactionKey(), JSON.stringify(payload)); } catch (e) {}
        btn.textContent = "Send another reply";
        $("reaction-reply").value = "";
        updateReactionCount();
        $("reaction-status").textContent = "Sent (" + window.SurpriseIcons.reactionLabel(payload.reaction) + "). " +
          (currentCard && currentCard.senderName ? currentCard.senderName : "They") +
          " will see it in their replies inbox.";
      })
      .catch(function (body) {
        $("reaction-status").textContent = previousStatus;
        setTimeout(function () {
          $("reaction-status").textContent = body && body.code === "reactions_setup_pending"
          ? "Reactions are opening soon. Your card is saved here meanwhile."
          : (body && body.error) || "Could not send just now. Please try again.";
        }, 60);
      })
      .then(function () { btn.disabled = false; });
  }
  function isSaved() {
    return !!(L && currentSlug && L.savedCards().some(function (c) { return c.slug === currentSlug; }));
  }
  function updateSaveButton() {
    var btn = $("view-save-btn");
    if (btn) { btn.innerHTML = isSaved() ? window.SurpriseIcons.icon("check") + "Kept" : window.SurpriseIcons.icon("heart") + "Keep this card"; btn.setAttribute("aria-pressed", isSaved() ? "true" : "false"); }
  }
  function downloadCalendar() {
    if (!currentCard) return;
    var d = currentCard.createdAt ? new Date(currentCard.createdAt) : new Date();
    if (isNaN(d)) d = new Date();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var stamp = d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + "T090000Z";
    var ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Surprise!!//Card Memory//EN","BEGIN:VEVENT",
      "UID:" + currentSlug + "@usesurprise.cv","DTSTAMP:" + stamp,"DTSTART:" + stamp,
      "RRULE:FREQ=YEARLY",
      "SUMMARY:Revisit your Surprise!! card from " + (currentCard.senderName || "someone special"),
      "DESCRIPTION:Open your keepsake card: https://usesurprise.cv/c/" + currentSlug,
      "END:VEVENT","END:VCALENDAR"].join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "surprise-card-memory.ics"; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    $("view-save-status").textContent = "Yearly reminder downloaded. Add it to your calendar to revisit this card.";
  }

  function flip() {
    flipped = !flipped;
    $("view-card-flip").classList.toggle("flipped", flipped);
    $("view-flip-btn").innerHTML = flipped ? "See card front" : window.SurpriseIcons.icon("mail") + "Read inside";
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
    currentSlug = slug;
    if (!slug) {
      showStatus("This card link does not look complete.<br><a href=\"/send-card?occasion=new-year\">Create your free card</a>");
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
    authToken().then(function (token) {
      var headers = { Accept: "application/json" };
      if (token) headers.Authorization = "Bearer " + token;
      return fetch("/api/cards?slug=" + encodeURIComponent(slug) + (countView ? "" : "&count=0"),
        { headers: headers });
    })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (body) {
          if (!r.ok) {
            if (body.code === "cards_setup_pending") {
              throw new Error("setup");
            }
            throw new Error("notfound");
          }
          viewerFlags = body;
          return body.card;
        });
      })
      .then(renderCard)
      .catch(function (err) {
        if (err.message === "setup") {
          showStatus("Cards are being set up right now. Please open this link again soon.<br><a href=\"/cards\">See occasion cards</a>");
        } else {
          showStatus("This card is no longer available. It may have been deleted by the sender.<br><a href=\"/send-card?occasion=new-year\">Create your free card</a>");
        }
      });

    $("envelope").addEventListener("click", function () {
      $("envelope").hidden = true;
      var wrap = $("card-wrap");
      wrap.hidden = false;
      wrap.classList.add("reveal");
      if (!viewerFlags.viewerIsAdmin && !viewerFlags.viewerIsSender) $("reaction-panel").hidden = false;
    });
    $("view-flip-btn").addEventListener("click", flip);
    $("view-card-flip").addEventListener("click", flip);
    $("view-card-flip").addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    });
    $("view-keepsake-btn").addEventListener("click", function () {
      if (!currentCard || !L) return;
      L.downloadKeepsake({
        headline: currentCard.headline, message: currentCard.message,
        memoryLine: currentCard.memoryLine, recipientName: currentCard.recipientName,
        senderName: currentCard.senderName, palette: paletteFor(currentCard.palette),
        motif: currentCard.motif, createdAt: currentCard.createdAt,
        memoryLabel: isGroupCard(currentCard) ? "A memory this group shares" : "A memory only we know",
        occasionLabel: occasionLabel(currentCard) + " card"
      });
      $("view-save-status").textContent = "Keepsake image saving to your downloads. Keep it in your gallery.";
    });
    $("view-save-btn").addEventListener("click", function () {
      if (!currentCard || !L) return;
      if (isSaved()) {
        L.removeSavedCard(currentSlug);
        $("view-save-status").textContent = "Removed from this device" +
          (window.CardAuth && window.CardAuth.user() ? " and your account." : ".");
        if (window.CardAuth && window.CardAuth.user()) {
          window.CardAuth.authFetch("/api/cards?action=saved&slug=" + encodeURIComponent(currentSlug), {
            method: "DELETE", headers: { Accept: "application/json" }
          }).catch(function () {});
        }
      } else {
        L.saveCardLocally({
          slug: currentSlug, url: "https://usesurprise.cv/c/" + currentSlug,
          headline: currentCard.headline, senderName: currentCard.senderName,
          recipientName: currentCard.recipientName, createdAt: currentCard.createdAt
        });
        if (window.CardAuth && window.CardAuth.user()) {
          $("view-save-status").textContent = "Kept. Syncing to your account…";
          window.CardAuth.authFetch("/api/cards?action=saved", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ slug: currentSlug })
          }).then(function (r) {
            $("view-save-status").textContent = r.ok
              ? "Kept and synced to your account. It will appear on any device where you log in with the same email."
              : "Kept on this device. Account sync is opening soon.";
          }).catch(function () {
            $("view-save-status").textContent = "Kept on this device. It will sync when you are back online and logged in.";
          });
        } else {
          $("view-save-status").innerHTML = "Kept on this device only. " +
            '<a href="/cards?login=1">Log in</a> to sync kept cards to your account and other devices.';
        }
      }
      updateSaveButton();
    setupReaction(currentCard);
    });
    $("view-copy-btn").addEventListener("click", function () {
      var url = "https://usesurprise.cv/c/" + currentSlug;
      if (navigator.clipboard) navigator.clipboard.writeText(url);
      $("view-save-status").textContent = "Card link copied.";
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-reaction]"), function (b) {
      b.addEventListener("click", function () {
        selectedReaction = b.getAttribute("data-reaction");
        syncReactionChoices();
      });
    });
    $("reaction-reply").addEventListener("input", updateReactionCount);
    $("reaction-send").addEventListener("click", sendReaction);
    $("view-calendar-btn").addEventListener("click", downloadCalendar);
  });
})();
