// Surprise!! unified free-card sender for every occasion.
// Shuffle a ready-made Christmas card or write a custom one, add
// names, create a private /c/<slug> with a free sender account
// link the recipient opens to see only the card.
(function () {
  "use strict";
  var L = window.CardsLogic;
  if (!L) return;
  var $ = function (id) { return document.getElementById(id); };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var params = new URLSearchParams(location.search);
  var draft = null;
  try { draft = JSON.parse(localStorage.getItem("surprise_card_draft") || sessionStorage.getItem("surprise_card_draft") || "null"); } catch (e) {}
  if (draft && draft.savedAt && Date.now() - draft.savedAt > 7 * 24 * 60 * 60 * 1000) draft = null;
  var OCCASION_ID = L.occasionById(params.get("occasion") ||
    (document.body && document.body.getAttribute("data-occasion")) ||
    (draft && draft.occasion) || "new-year").id;
  var OCCASION = L.occasionById(OCCASION_ID);
  var MOTIF_SETS = {
    "new-year": ["fireworks", "sparkles", "star", "gift", "heart", "ribbon"],
    "boxing-day": ["gift", "ribbon", "heart", "sparkles", "star", "mail"],
    "christmas": ["tree", "snow", "gift", "sparkles", "star", "candle"],
    "birthday": ["cake", "balloon", "gift", "sparkles", "flower", "star"],
    "anniversary": ["hearts", "heart", "flower", "sparkles", "ribbon", "mail"],
    "congratulations": ["trophy", "star", "sparkles", "gift", "balloon", "heart"],
    "thank-you": ["pray", "flower", "heart", "sparkles", "mail", "star"],
    "just-because": ["mail", "flower", "heart", "sparkles", "gift", "sun"]
  };
  var MOTIFS = MOTIF_SETS[OCCASION_ID] || MOTIF_SETS["just-because"];
  var state = {
    group: L.groupById((draft && draft.group) || params.get("group") || "friends").id,
    tone: L.toneById((draft && draft.tone) || params.get("tone") || "warm").id,
    mode: "shuffle", // suggestions, always editable; or "custom"
    card: null, flipped: false, edited: false,
    customPalette: OCCASION_ID === "boxing-day" ? 6 : OCCASION_ID === "christmas" ? 0 : 1, customMotif: MOTIFS[0],
    createdUrl: "", draftReady: false
  };

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function wordCount(text) {
    return String(text || "").trim().split(/\s+/).filter(Boolean).length;
  }

  function currentCard() {
    return {
      headline: $("custom-headline").value.trim(),
      message: $("custom-message").value.trim(),
      memoryLine: $("memory-line").value.trim(),
      tone: state.tone,
      palette: L.PALETTES[state.customPalette],
      paletteName: L.PALETTE_NAMES[state.customPalette],
      motif: state.customMotif,
      isCustom: state.mode === "custom" || state.edited || !!$("memory-line").value.trim()
    };
  }

  function isGroup() { return L.isWhatsAppGroup(state.group); }
  function updateGroupFields() {
    var group = L.groupById(state.group);
    var groupCard = isGroup();
    if ($("recipient-label")) $("recipient-label").textContent = groupCard ? "WhatsApp group name" : "Their name";
    if ($("recipient-hint")) $("recipient-hint").textContent = groupCard
      ? "Shown on the card front."
      : "Shown on the card front.";
    $("recipient-name").placeholder = groupCard ? (group.namePlaceholder || "e.g. SS3 Class of 2026") : "e.g. Adaeze";
    if ($("memory-title")) $("memory-title").innerHTML = "3. " + window.SurpriseIcons.icon("camera") + (groupCard
      ? "Add one memory this group shares" : "Add one memory only you two know");
    if ($("memory-hint")) $("memory-hint").textContent = groupCard
      ? "Optional. One shared moment."
      : "Optional. One shared moment.";
    $("memory-line").placeholder = groupCard
      ? "e.g. That night the group stayed up helping everybody prepare"
      : ($("memory-line").getAttribute("data-person-placeholder") || $("memory-line").placeholder);
    if ($("send-memory-display-label")) $("send-memory-display-label").textContent = groupCard
      ? "A memory this group shares" : "A memory only we know";
  }
  function pulsePicked(containerId) {
    var host = $(containerId); if (!host) return;
    var btn = host.querySelector(".active"); if (!btn) return;
    btn.classList.remove("chip-picked"); void btn.offsetWidth; btn.classList.add("chip-picked");
    setTimeout(function () { btn.classList.remove("chip-picked"); }, 420);
  }
  function updateSummary() {
    var el = $("selected-summary"); if (!el) return;
    var next = !$("recipient-name").value.trim()
      ? (isGroup() ? "Next: add the group name" : "Next: add their name")
      : "Next: check the preview, then send";
    el.innerHTML = window.SurpriseIcons.icon("check-circle") +
      "<span>Selected: " + esc(OCCASION.label) + " \u00B7 " + esc(L.groupById(state.group).label) +
      " \u00B7 " + esc(L.toneById(state.tone).label) + " \u00B7 " +
      esc(state.customMotif.replace(/-/g, " ")) + " design</span><small>" + esc(next) + "</small>";
  }
  function renderPreview() {
    updateGroupFields();
    updateSummary();
    var card = currentCard();
    L.applyPalette($("send-card-flip"), card.palette);
    $("send-card-motif").innerHTML = window.SurpriseIcons.motifIcon(card.motif);
    $("send-card-occasion").textContent = OCCASION.label + " card · " + L.toneById(state.tone).label + " · for " + L.groupById(state.group).label;
    $("send-card-headline").textContent = card.headline || "Your headline";
    var to = $("recipient-name").value.trim();
    var from = $("sender-name").value.trim();
    $("send-card-to").textContent = to ? "For " + to : (isGroup() ? "For our WhatsApp group" : "For someone special");
    $("send-inside-headline").textContent = card.headline || "Your headline";
    $("send-card-message").textContent = card.message;
    $("send-card-memory").hidden = !card.memoryLine;
    $("send-memory-text").textContent = card.memoryLine ? "\u201C" + card.memoryLine + "\u201D" : "";
    var today = L.formatCardDate(new Date());
    $("send-card-date").textContent = today;
    $("send-inside-date").textContent = today;
    $("send-postmark").innerHTML = "Surprise!!<br>" + esc(today);
    updateProgress();
    $("send-card-from").textContent = from ? "With love, " + from : "With love, via Surprise!!";
    $("send-panel-headline").textContent = card.headline || "Your headline";
    $("send-panel-message").textContent = card.message + (card.memoryLine ? "\n\n" + (isGroup() ? "A memory this group shares: " : "A memory only we know: ") + card.memoryLine : "");
    $("send-card-flip").classList.toggle("flipped", state.flipped);
    $("send-flip-btn").textContent = state.flipped ? "See card front" : "Flip to read inside";
  }

  function saveDraft() {
    if (!state.draftReady) return;
    try {
      localStorage.setItem("surprise_card_draft", JSON.stringify({
        occasion: OCCASION_ID, group: state.group, tone: state.tone,
        recipientName: $("recipient-name").value,
        senderName: $("sender-name").value,
        memoryLine: $("memory-line").value,
        headline: $("custom-headline").value,
        message: $("custom-message").value,
        savedAt: Date.now()
      }));
    } catch (e) {}
  }

  var shuffleSeq = 0;
  function shuffle(feedback) {
    var seq = ++shuffleSeq;
    L.ensureOccasion(OCCASION_ID).then(function () {
      if (seq === shuffleSeq) shuffleNow(feedback);
    }).catch(function () {});
  }
  function shuffleNow(feedback) {
    var prev = state.card ? state.card.messageIndex : null;
    state.card = L.drawCard(OCCASION_ID, state.group, [], { avoidIndex: prev, tone: state.tone });
    state.customPalette = state.card.paletteIndex != null ? state.card.paletteIndex : state.card.designIndex % L.PALETTES.length;
    state.customMotif = state.card.motif;
    state.edited = false;
    $("custom-headline").value = state.card.headline;
    $("custom-message").value = state.card.message;
    state.flipped = false;
    renderDesignPickers();
    renderPreview();
    updateCounter();
    saveDraft();
    if (feedback) {
      var flip = $("send-card-flip");
      flip.classList.remove("card-refreshed");
      void flip.offsetWidth;
      flip.classList.add("card-refreshed");
      setTimeout(function () { flip.classList.remove("card-refreshed"); }, 520);
    }
  }
  function renderTones() {
    $("tone-chips").innerHTML = L.TONES.map(function (t) {
      return '<button type="button" class="type-chip' + (t.id === state.tone ? " active" : "") +
        '" data-id="' + t.id + '" aria-pressed="' + (t.id === state.tone) + '">' +
        '<span class="chip-icon" aria-hidden="true">' + window.SurpriseIcons.icon(t.icon) + "</span>" + esc(t.label) + "</button>";
    }).join("");
    Array.prototype.forEach.call($("tone-chips").querySelectorAll(".type-chip"), function (btn) {
      btn.addEventListener("click", function () {
        state.tone = btn.getAttribute("data-id");
        renderTones(); pulsePicked("tone-chips");
        if (state.mode === "shuffle") shuffle(); else renderPreview();
      });
    });
  }
  function updateProgress() {
    var whoDone = !!$("recipient-name").value.trim();
    var memoryDone = !!$("memory-line").value.trim();
    var wordsDone = wordCount($("custom-message").value) >= 30;
    var sent = !!state.createdUrl;
    // One coherent sequence: rose = done, gold ring = current step,
    // dashed = optional. Feeling/words are pre-filled, so they only
    // turn done once Who is complete instead of glowing green alone.
    var states = {
      "prog-who": whoDone ? "done" : "current",
      "prog-feel": whoDone ? "done" : "",
      "prog-memory": memoryDone ? "done" : "optional",
      "prog-words": whoDone && wordsDone ? "done" : "",
      "prog-send": sent ? "done" : (whoDone ? "current" : "")
    };
    Object.keys(states).forEach(function (id) {
      var el = $(id); if (!el) return;
      el.classList.remove("done", "current", "optional");
      if (states[id]) el.classList.add(states[id]);
      if (states[id] === "current") el.setAttribute("aria-current", "step");
      else el.removeAttribute("aria-current");
    });
    var left = 180 - $("memory-line").value.length;
    $("memory-counter").textContent = $("memory-line").value.trim()
      ? "Beautiful. That line makes this card unmistakably " + (isGroup() ? "your group's" : "theirs") + ". " + left + " characters left."
      : "One specific detail beats ten generic lines.";
  }
  function renderOccasions() {
    var host = $("occasion-chips-send");
    if (host) {
      host.innerHTML = L.OCCASIONS.map(function (o) {
        return '<button type="button" class="type-chip' + (o.id === OCCASION_ID ? " active" : "") +
          '" data-occasion="' + o.id + '" aria-pressed="' + (o.id === OCCASION_ID) + '">' +
          '<span class="chip-icon" aria-hidden="true">' + window.SurpriseIcons.icon(o.icon) + "</span>" + esc(o.label) +
          (o.featured ? ' <span class="featured-tag">Featured</span>' : "") + "</button>";
      }).join("");
      Array.prototype.forEach.call(host.querySelectorAll("[data-occasion]"), function (btn) {
        btn.addEventListener("click", function () {
          OCCASION_ID = btn.getAttribute("data-occasion");
          OCCASION = L.occasionById(OCCASION_ID);
          MOTIFS = MOTIF_SETS[OCCASION_ID] || MOTIF_SETS["just-because"];
          state.customMotif = MOTIFS[0];
          try {
            var u = new URL(location.href); u.searchParams.set("occasion", OCCASION_ID);
            history.replaceState(null, "", u.pathname + u.search);
          } catch (e) {}
          renderOccasions(); pulsePicked("occasion-chips-send");
          if (state.mode === "shuffle") shuffle(); else { renderDesignPickers(); renderPreview(); }
          saveDraft();
        });
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-occasion-label]"), function (el) {
      el.textContent = OCCASION.label;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-occasion-icon]"), function (el) {
      el.innerHTML = window.SurpriseIcons.icon(OCCASION.icon);
    });
    document.title = "Send a free " + OCCASION.label + " card — Surprise!!";
  }
  function renderGroups() {
    var sections = [];
    L.GROUPS.forEach(function (g) { if (sections.indexOf(g.section) === -1) sections.push(g.section); });
    $("send-group-chips").innerHTML = sections.map(function (section) {
      return '<span class="group-section-label">' + esc(section) + "</span>" +
        L.GROUPS.filter(function (g) { return g.section === section; }).map(function (g) {
          return '<button type="button" class="type-chip' + (g.id === state.group ? " active" : "") +
            '" data-id="' + g.id + '" aria-pressed="' + (g.id === state.group) + '">' +
            '<span class="chip-icon" aria-hidden="true">' + window.SurpriseIcons.icon(g.icon) + "</span>" + esc(g.label) + "</button>";
        }).join("");
    }).join("");
    Array.prototype.forEach.call($("send-group-chips").querySelectorAll(".type-chip"), function (btn) {
      btn.addEventListener("click", function () {
        state.group = btn.getAttribute("data-id");
        renderGroups(); pulsePicked("send-group-chips");
        if (state.mode === "shuffle") shuffle(); else renderPreview();
      });
    });
  }

  function setMode(mode) {
    state.mode = mode;
    state.flipped = false;
    $("mode-shuffle").classList.toggle("active", mode === "shuffle");
    $("mode-custom").classList.toggle("active", mode === "custom");
    $("mode-shuffle").setAttribute("aria-pressed", mode === "shuffle");
    $("mode-custom").setAttribute("aria-pressed", mode === "custom");
    $("send-shuffle-btn").hidden = mode !== "shuffle";
    var modeBtn = mode === "shuffle" ? $("mode-shuffle") : $("mode-custom");
    modeBtn.classList.remove("chip-picked"); void modeBtn.offsetWidth; modeBtn.classList.add("chip-picked");
    if (mode === "custom" && !state.edited) {
      var wish = OCCASION.label === "Just Because" ? "Thinking of you" : "Happy " + OCCASION.label;
      if (OCCASION_ID === "christmas") wish = "Merry Christmas";
      if (OCCASION_ID === "thank-you") wish = "Thank you";
      $("custom-headline").value = wish + (isGroup() ? ", family" : ", with all my heart");
      $("custom-message").value = isGroup()
        ? "I just want everybody in this group to know how much your presence, prayers, laughter and support have meant. Thank you for showing up for one another in ways big and small. I pray this season brings every home here peace, good health, laughter and beautiful new beginnings. You are all deeply appreciated, today and always."
        : "I just want you to know how much your presence has meant to me. Thank you for your love, your kindness and every small way you made hard days easier. I pray this season brings you peace, good health, laughter and beautiful new beginnings. You are deeply appreciated, today and always.";
    }
    renderPreview();
    updateCounter();
  }

  function updateCounter() {
    var words = wordCount($("custom-message").value);
    var el = $("word-counter");
    if (words < 30) {
      el.textContent = words + " words. Add " + (30 - words) + " more heartfelt words (at least 30).";
      el.className = "word-counter bad";
    } else if (words > 120) {
      el.textContent = words + " words. A little long, keep it under 120 words.";
      el.className = "word-counter bad";
    } else {
      el.textContent = words + " words. Beautiful, that reads heartfelt.";
      el.className = "word-counter ok";
    }
  }

  function renderDesignPickers() {
    $("swatch-row").innerHTML = L.PALETTES.map(function (p, i) {
      return '<button type="button" class="swatch' + (i === state.customPalette ? " active" : "") +
        '" data-i="' + i + '" style="background:radial-gradient(circle at 78% 22%,' + p.accent + ' 0 18%,transparent 19%),linear-gradient(140deg,' + p.bg + ',' + p.bg2 + ')" aria-label="Card colour ' + L.PALETTE_NAMES[i] + '"></button>';
    }).join("");
    Array.prototype.forEach.call($("swatch-row").querySelectorAll(".swatch"), function (btn) {
      btn.addEventListener("click", function () {
        state.customPalette = Number(btn.getAttribute("data-i"));
        renderDesignPickers(); pulsePicked("swatch-row"); renderPreview();
      });
    });
    $("motif-row").innerHTML = MOTIFS.map(function (m) {
      return '<button type="button" class="motif-btn' + (m === state.customMotif ? " active" : "") +
        '" data-m="' + m + '" aria-label="Card design: ' + m.replace(/-/g, " ") + '" aria-pressed="' + (m === state.customMotif) + '">' + window.SurpriseIcons.motifIcon(m) + "</button>";
    }).join("");
    Array.prototype.forEach.call($("motif-row").querySelectorAll(".motif-btn"), function (btn) {
      btn.addEventListener("click", function () {
        state.customMotif = btn.getAttribute("data-m");
        renderDesignPickers(); pulsePicked("motif-row"); renderPreview();
      });
    });
  }

  function showError(text) {
    var el = $("send-error");
    el.textContent = text;
    el.hidden = !text;
    if (text) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  }

  function doCreateLink() {
    var card = currentCard();
    var payload = {
      occasion: OCCASION_ID,
      group: state.group,
      headline: card.headline,
      message: card.message,
      palette: card.paletteName,
      motif: card.motif,
      isCustom: card.isCustom,
      tone: card.tone,
      memoryLine: card.memoryLine,
      recipientName: $("recipient-name").value.trim(),
      senderName: $("sender-name").value.trim()
    };
    // Friendly client checks first; the server checks again.
    if (card.headline.length < 3) return showError("Give your card a headline.");
    var words = wordCount(card.message);
    if (words < 30) return showError("Your message needs at least 30 heartfelt words. It has " + words + " so far.");
    if (words > 120) return showError("Your message is a little long. Keep it under 120 words.");
    if (!payload.recipientName) return showError(isGroup() ? "Add your WhatsApp group name, for example SS3 Class of 2026." : "Add the name of the person receiving the card.");
    if (!payload.senderName && !(window.CardAuth && window.CardAuth.user() && window.CardAuth.user().name)) {
      return showError("Add your name so they know who sent the card.");
    }
    showError("");
    var btn = $("create-link-btn");
    btn.disabled = true;
    btn.textContent = "Creating your link…";
    (window.CardAuth && window.CardAuth.authFetch
      ? window.CardAuth.authFetch("/api/cards", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        })
      : fetch("/api/cards", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        })).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok) {
          if (r.status === 401 || body.code === "signup_required") {
            if (window.CardAuth) window.CardAuth.open("login", doCreateLink);
            throw new Error("Log in once more to send this card. You will stay signed in after that.");
          }
          if (body.code === "cards_setup_pending") {
            throw new Error("Card links are being set up right now. Your card is ready above, please try creating the link again soon.");
          }
          throw new Error(body.error || "Could not create your card link. Please try again.");
        }
        return body;
      });
    }).then(function (body) {
      state.createdUrl = body.url;
      try { localStorage.removeItem("surprise_card_draft"); sessionStorage.removeItem("surprise_card_draft"); } catch (e) {}
      if (window.CardAuth && window.CardAuth.updateName && payload.senderName) {
        window.CardAuth.updateName(payload.senderName);
      }
      $("success-link").textContent = body.url;
      var groupName = payload.recipientName;
      var waText = isGroup()
        ? "Hello everyone, I made our group " + (groupName ? "(" + groupName + ") " : "") + "a " + OCCASION.label + " card " +
          ". Open it here: " + body.url
        : "I made you a " + OCCASION.label + " card. Open it here: " + body.url;
      $("wa-share-btn").href = "https://wa.me/?text=" + encodeURIComponent(waText);
      $("wa-share-btn").textContent = isGroup() ? "Send to WhatsApp group" : "Send link on WhatsApp";
      if ($("success-copy")) $("success-copy").textContent = isGroup()
        ? "Drop it in the group. Every reply comes to your inbox below."
        : "Send it. Their reply comes to your inbox below.";
      $("success-panel").hidden = false;
      updateProgress();
      window.dispatchEvent(new Event("surprise-card-created"));
      if (window.SurpriseUpdateCheck) window.SurpriseUpdateCheck.check();
      $("success-status").textContent = "";
      $("success-panel").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    }).catch(function (err) {
      showError(err.message);
    }).then(function () {
      btn.disabled = false;
      btn.textContent = "Create my card link";
    });
  }

  function createLink() {
    // Force the free account first; the modal resumes creation after.
    if (window.CardAuth) window.CardAuth.requireAuth(doCreateLink);
    else doCreateLink();
  }

  function snow() {
    var canvas = $("send-snow");
    var conn = navigator.connection || {};
    if (!canvas || reduced || conn.saveData || /2g/.test(conn.effectiveType || "") || ["christmas","boxing-day","new-year"].indexOf(OCCASION_ID) === -1) return;
    var ctx = canvas.getContext("2d");
    var flakes = [];
    function size() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    size();
    window.addEventListener("resize", size);
    for (var i = 0; i < 36; i++) {
      flakes.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.4, s: 0.0006 + Math.random() * 0.0014, drift: Math.random() * Math.PI * 2 });
    }
    (function tick() {
      if (document.hidden) { requestAnimationFrame(tick); return; }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(196,87,122,.35)";
      flakes.forEach(function (f) {
        f.y += f.s;
        f.drift += 0.008;
        if (f.y > 1) { f.y = -0.02; f.x = Math.random(); }
        ctx.beginPath();
        ctx.arc((f.x + Math.sin(f.drift) * 0.008) * canvas.width, f.y * canvas.height, f.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(tick);
    })();
  }

  document.addEventListener("DOMContentLoaded", function () {
    $("memory-line").setAttribute("data-person-placeholder", $("memory-line").placeholder);
    renderOccasions();
    renderGroups();
    renderTones();
    renderDesignPickers();
    shuffle();
    if (draft) {
      if (draft.recipientName) $("recipient-name").value = draft.recipientName;
      if (draft.senderName) $("sender-name").value = draft.senderName;
      if (draft.memoryLine) $("memory-line").value = draft.memoryLine;
      if (draft.headline) { $("custom-headline").value = draft.headline; state.edited = true; }
      if (draft.message) { $("custom-message").value = draft.message; state.edited = true; }
      // Draft stays on this device until the card is created, so a
      // reload or coming back tomorrow does not lose the words.
    }
    setMode(params.get("mode") === "custom" ? "custom" : "shuffle");
    state.draftReady = true;
    renderPreview(); updateCounter(); saveDraft();
    snow();

    $("mode-shuffle").addEventListener("click", function () { setMode("shuffle"); });
    $("mode-custom").addEventListener("click", function () { setMode("custom"); });
    $("send-shuffle-btn").addEventListener("click", function () {
      var btn = $("send-shuffle-btn");
      btn.disabled = true;
      btn.textContent = "Finding another…";
      shuffle(true);
      setTimeout(function () {
        btn.disabled = false;
        btn.textContent = "Show me another that fits";
      }, reduced ? 180 : 520);
      // No signup prompt here: it used to cover this button after the
      // first shuffle. The account gate still appears when creating
      // the card link.
    });
    function flip() { state.flipped = !state.flipped; renderPreview(); }
    $("send-flip-btn").addEventListener("click", flip);
    $("send-card-flip").addEventListener("click", flip);
    $("send-card-flip").addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    });
    window.addEventListener("surprise-preserve-draft", saveDraft);
    ["custom-headline", "custom-message", "recipient-name", "sender-name", "memory-line"].forEach(function (id) {
      $(id).addEventListener("input", function () {
        if (id === "custom-headline" || id === "custom-message") state.edited = true;
        renderPreview(); updateCounter(); saveDraft();
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-memory-example]"), function (btn) {
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", function () {
        $("memory-line").value = btn.getAttribute("data-memory-example");
        Array.prototype.forEach.call(document.querySelectorAll("[data-memory-example]"), function (b) {
          b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", b === btn);
        });
        btn.classList.remove("chip-picked"); void btn.offsetWidth; btn.classList.add("chip-picked");
        renderPreview(); $("memory-line").focus();
      });
    });
    $("create-link-btn").addEventListener("click", createLink);
    function prefillFromAccount() {
      var u = window.CardAuth && window.CardAuth.user();
      if (u && u.name && !$("sender-name").value.trim()) {
        $("sender-name").value = u.name;
        renderPreview();
      }
    }
    if (window.CardAuth) window.CardAuth.onChange(prefillFromAccount);
    prefillFromAccount();
    $("copy-link-btn").addEventListener("click", function () {
      var done = function () { $("success-status").textContent = isGroup() ? "Link copied. Drop it in your WhatsApp group." : "Link copied. Send it to your person."; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(state.createdUrl).then(done, done);
      } else done();
    });
    $("share-link-btn").addEventListener("click", function () {
      // Keep the URL only in the url field: Android/WhatsApp append it to
      // the text, so including it in both shares the link twice. The
      // clipboard fallback has no url field, so it carries the link once.
      var shareText = isGroup()
        ? "Hello everyone, I made our group a " + OCCASION.label + " card. Open it here:"
        : "I made you a " + OCCASION.label + " card. Open it here:";
      if (navigator.share) {
        navigator.share({ title: isGroup() ? "A " + OCCASION.label + " card for our group" : "A " + OCCASION.label + " card for you", text: shareText, url: state.createdUrl }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(shareText + " " + state.createdUrl).then(function () {
          $("success-status").textContent = "Share text copied. Paste it anywhere.";
        });
      }
    });
    $("create-another-btn").addEventListener("click", function () {
      $("success-panel").hidden = true;
      $("recipient-name").value = "";
      $("memory-line").value = "";
      state.createdUrl = "";
      if (state.mode === "shuffle") shuffle(); else renderPreview();
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  });
})();
