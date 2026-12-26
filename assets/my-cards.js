// Surprise!! memory retention: cards you sent (account) + cards
// saved on this phone (recipient keepsakes). Renders into #my-cards.
(function () {
  "use strict";
  var L = window.CardsLogic;
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDateTime(v) {
    if (!v) return "";
    var d = new Date(v);
    if (isNaN(d)) return "";
    return d.toLocaleDateString("en-NG", { day: "numeric", month: "short" }) + ", " +
      d.toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit" });
  }
  function paletteFor(name) {
    if (!L) return null;
    var i = L.PALETTE_NAMES.indexOf(name);
    return L.PALETTES[i === -1 ? 0 : i];
  }
  var sentCards = [];
  var accountSaved = null; // null = not loaded / sync unavailable
  var savedSyncNote = "";
  var pendingDelete = null;
  var deleteBusy = false;
  var lastTrigger = null;
  function ensureDeleteModal() {
    var modal = document.getElementById("card-delete-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "card-delete-modal";
    modal.className = "dash-modal-overlay";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="dash-modal" role="dialog" aria-modal="true" aria-labelledby="card-delete-title">' +
      '<div class="dash-modal-head"><h2 id="card-delete-title">Delete this card?</h2>' +
      '<button class="dash-modal-x" type="button" data-delete-close aria-label="Close">×</button></div>' +
      '<div class="dash-modal-body">' +
      '<div class="notice error" id="card-delete-error" role="alert" hidden></div>' +
      '<p id="card-delete-text"></p>' +
      '<p>The card link will stop working for everyone. If they already saved the keepsake image, that image stays theirs. This cannot be undone.</p>' +
      '</div><div class="dash-modal-footer">' +
      '<button class="btn btn-ghost" type="button" data-delete-close>Keep card</button>' +
      '<span style="flex:1"></span>' +
      '<button class="btn btn-danger" type="button" id="card-delete-confirm">Yes, delete</button>' +
      "</div></div>";
    document.body.appendChild(modal);
    Array.prototype.forEach.call(modal.querySelectorAll("[data-delete-close]"), function (b) {
      b.addEventListener("click", closeDeleteModal);
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeDeleteModal();
    });
    modal.querySelector("#card-delete-confirm").addEventListener("click", confirmDelete);
    modal.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeDeleteModal(); return; }
      if (e.key !== "Tab") return;
      var focusables = Array.prototype.filter.call(
        modal.querySelectorAll("button"), function (el) { return !el.disabled; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    return modal;
  }
  function openDeleteModal(card, trigger) {
    pendingDelete = card;
    lastTrigger = trigger || null;
    var modal = ensureDeleteModal();
    modal.querySelector("#card-delete-text").textContent =
      "Delete \u201C" + (card.headline || "this card") + "\u201D for " +
      (card.recipientName || "your recipient") + "?";
    var err = modal.querySelector("#card-delete-error");
    err.hidden = true; err.textContent = "";
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var keep = modal.querySelector("[data-delete-close].btn");
    if (keep) keep.focus();
  }
  function closeDeleteModal() {
    if (deleteBusy) return;
    var modal = document.getElementById("card-delete-modal");
    if (modal) modal.hidden = true;
    document.body.classList.remove("modal-open");
    pendingDelete = null;
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
    lastTrigger = null;
  }
  function confirmDelete() {
    if (!pendingDelete || deleteBusy) return;
    var card = pendingDelete;
    var modal = ensureDeleteModal();
    var btn = modal.querySelector("#card-delete-confirm");
    deleteBusy = true;
    btn.disabled = true;
    btn.textContent = "Deleting…";
    window.CardAuth.authFetch("/api/cards?slug=" + encodeURIComponent(card.slug), {
      method: "DELETE",
      headers: { Accept: "application/json" }
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok) throw new Error(body.error || "Could not delete this card. Please try again.");
        return body;
      });
    }).then(function () {
      sentCards = sentCards.filter(function (c) { return c.slug !== card.slug; });
      deleteBusy = false;
      btn.disabled = false;
      btn.textContent = "Yes, delete";
      closeDeleteModal();
      renderSentList("Card deleted. Its link no longer works.");
    }).catch(function (err) {
      deleteBusy = false;
      btn.disabled = false;
      btn.textContent = "Yes, delete";
      var box = modal.querySelector("#card-delete-error");
      box.textContent = err.message;
      box.hidden = false;
    });
  }
  function renderSentList(message) {
    var list = document.getElementById("my-sent-list");
    if (!list) return;
    var cards = sentCards;
    var note = message ? '<p class="my-card-meta" role="status">' + esc(message) + "</p>" : "";
    if (!cards.length) {
      list.innerHTML = note + '<p class="my-card-meta">No cards sent yet. Your first one will live here.</p>';
      return;
    }
    list.innerHTML = note + cards.map(function (c, i) {
      return '<div class="my-card-row"><div><strong>' + esc(c.headline) + '</strong>' +
        '<div class="my-card-meta">' + esc(L ? L.occasionById(c.occasion).label : "Christmas") +
        (L && L.isWhatsAppGroup(c.group) ? " · WhatsApp group · " + esc(L.groupById(c.group).label) : "") +
        " · For " + esc(c.recipientName) + " · " + esc(L.formatCardDate(c.createdAt)) +
        " · " + c.views + (c.views === 1 ? " open" : " opens") +
        (c.memoryLine ? " · with your memory line" : "") + '</div>' +
        '<div class="my-card-meta">' + (c.openedAt
          ? "Opened " + esc(fmtDateTime(c.openedAt))
          : "Not opened yet") + '</div>' +
        (c.reaction ? '<div class="my-card-meta">' + esc(c.reaction) +
          (c.reactionName ? " from " + esc(c.reactionName) : "") +
          (c.reactedAt ? " · " + esc(fmtDateTime(c.reactedAt)) : "") +
          (c.reactionReply ? '<br>\u201C' + esc(c.reactionReply) + '\u201D' : "") + '</div>' : "") +
        '</div>' +
        '<div class="my-card-actions">' +
        '<a class="btn btn-rose btn-small" href="' + esc(c.url) + '">Open</a>' +
        '<button type="button" class="btn btn-ghost btn-small" data-copy-card="' + i + '">Copy link</button>' +
        '<button type="button" class="btn btn-ghost btn-small" data-keepsake="' + i + '">Keepsake</button>' +
        '<button type="button" class="btn btn-danger btn-small" data-delete-card="' + i + '">Delete</button>' +
        "</div></div>";
    }).join("");
    Array.prototype.forEach.call(list.querySelectorAll("[data-copy-card]"), function (b) {
      b.addEventListener("click", function () {
        var url = cards[Number(b.getAttribute("data-copy-card"))].url;
        if (navigator.clipboard) navigator.clipboard.writeText(url);
        b.textContent = "Copied ✓";
      });
    });
    Array.prototype.forEach.call(list.querySelectorAll("[data-keepsake]"), function (b) {
      b.addEventListener("click", function () {
        var c = cards[Number(b.getAttribute("data-keepsake"))];
        L.downloadKeepsake({
          headline: c.headline, message: c.message, memoryLine: c.memoryLine,
          recipientName: c.recipientName, senderName: c.senderName,
          palette: paletteFor(c.palette), motif: c.motif, createdAt: c.createdAt,
          memoryLabel: L && L.isWhatsAppGroup(c.group) ? "A memory this group shares" : "A memory only we know",
          occasionLabel: (L ? L.occasionById(c.occasion).label : "Christmas") + " card"
        });
      });
    });
    Array.prototype.forEach.call(list.querySelectorAll("[data-delete-card]"), function (b) {
      b.addEventListener("click", function () {
        openDeleteModal(cards[Number(b.getAttribute("data-delete-card"))], b);
      });
    });
  }
  function mergedSaved() {
    var local = L ? L.savedCards() : [];
    var bySlug = {};
    local.forEach(function (c) { bySlug[c.slug] = Object.assign({}, c, { synced: false }); });
    (accountSaved || []).forEach(function (c) {
      bySlug[c.slug] = Object.assign({}, bySlug[c.slug] || {}, c, { synced: true });
    });
    return Object.keys(bySlug).map(function (k) { return bySlug[k]; });
  }
  function syncSavedToAccount() {
    if (!window.CardAuth || !window.CardAuth.user()) return Promise.resolve();
    return window.CardAuth.authFetch("/api/cards?action=saved", {
      headers: { Accept: "application/json" }
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok) throw body;
        accountSaved = body.cards || [];
        savedSyncNote = "Synced to your account. Log in with the same email on another device to see them there.";
        // Upload cards kept locally before login / on this device.
        var localOnly = (L ? L.savedCards() : []).filter(function (c) {
          return !accountSaved.some(function (a) { return a.slug === c.slug; });
        });
        return Promise.all(localOnly.map(function (c) {
          return window.CardAuth.authFetch("/api/cards?action=saved", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ slug: c.slug })
          }).then(function (r2) {
            if (r2.ok) accountSaved.unshift(Object.assign({}, c, { synced: true }));
          }).catch(function () {});
        }));
      });
    }).catch(function (body) {
      accountSaved = null;
      savedSyncNote = body && body.code === "saved_cards_setup_pending"
        ? "Saved cards are on this device only for now. Account sync is opening soon."
        : "Could not sync saved cards just now. They are still kept on this device.";
    }).then(function () { renderSavedSection(); });
  }
  function renderSavedSection() {
    var host = document.getElementById("my-saved-list");
    if (!host) return;
    var saved = mergedSaved();
    var user = window.CardAuth && window.CardAuth.user();
    if (!saved.length && !user) { host.innerHTML = ""; return; }
    var html = '<h2>Cards kept for you</h2><p class="my-card-meta">' +
      esc(savedSyncNote || (user
        ? "Cards you keep sync to your account."
        : "Kept on this device only. Log in to sync them to your account and other devices.")) + "</p>";
    if (!saved.length) html += '<p class="my-card-meta">No kept cards yet. Tap “Keep” on a card someone sends you.</p>';
    html += saved.map(function (c) {
      return '<div class="my-card-row"><div><strong>' + esc(c.headline || "Your card") + '</strong>' +
        '<div class="my-card-meta">From ' + esc(c.senderName || "someone") + " · " +
        esc(L.formatCardDate(c.createdAt)) + " · " +
        (c.synced ? "Synced to account" : "This device only") + '</div></div>' +
        '<div class="my-card-actions"><a class="btn btn-rose btn-small" href="' + esc(c.url || ("https://usesurprise.cv/c/" + c.slug)) + '">Open</a>' +
        '<button type="button" class="btn btn-ghost btn-small" data-remove-saved="' + esc(c.slug) + '">Remove</button></div></div>';
    }).join("");
    host.innerHTML = html;
    Array.prototype.forEach.call(host.querySelectorAll("[data-remove-saved]"), function (b) {
      b.addEventListener("click", function () {
        var slug = b.getAttribute("data-remove-saved");
        if (L) L.removeSavedCard(slug);
        accountSaved = (accountSaved || []).filter(function (c) { return c.slug !== slug; });
        renderSavedSection();
        if (window.CardAuth && window.CardAuth.user()) {
          window.CardAuth.authFetch("/api/cards?action=saved&slug=" + encodeURIComponent(slug), {
            method: "DELETE", headers: { Accept: "application/json" }
          }).catch(function () {});
        }
      });
    });
  }
  function render() {
    var host = document.getElementById("my-cards");
    if (!host) return;
    var saved = L ? L.savedCards() : [];
    var user = window.CardAuth && window.CardAuth.user();
    var html = '<div id="my-saved-list"></div>';
    if (user) {
      html += '<h2 style="margin-top:26px">Cards you sent</h2>' +
        '<p class="my-card-meta">Synced to ' + esc(user.email) + '. Log in with this email on any device to see the same list, opens and reactions.</p>' +
        '<div id="my-sent-list"><p class="my-card-meta">Loading your cards…</p></div>';
    } else if (!saved.length) {
      html += '<h2>Your cards, kept</h2><p class="my-card-meta">Create a free account and every card you send is kept here with its opens. Log in with the same email on another device and the same cards appear there.</p>';
    }
    host.innerHTML = html;
    renderSavedSection();
    if (!user) return;
    syncSavedToAccount();
    window.CardAuth.authFetch("/api/cards?action=mine", {
      headers: { Accept: "application/json" }
    }).then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (body) {
        sentCards = body.cards || [];
        renderSentList("");
      }).catch(function () {
        var list = document.getElementById("my-sent-list");
        if (list) list.innerHTML = '<p class="my-card-meta">Could not load your cards just now.</p>';
      });
  }
  document.addEventListener("DOMContentLoaded", function () {
    render();
    if (window.CardAuth) window.CardAuth.onChange(render);
    window.addEventListener("surprise-card-created", function () { setTimeout(render, 400); });
  });
  window.SurpriseMyCards = { render: render };
})();
