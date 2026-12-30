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
  var inboxFilter = "all";
  var inboxQuery = "";
  function replyEntries(card) {
    var list = Array.isArray(card.replies) && card.replies.length ? card.replies.slice() : [];
    if (!list.length && card.reaction) list = [{
      id: card.slug + "-legacy-" + (card.reactedAt || "1"), reaction: card.reaction,
      reply: card.reactionReply || "", name: card.reactionName || "", reactedAt: card.reactedAt || null
    }];
    return list.map(function (r) {
      return { id: String(r.id || (card.slug + "-" + (r.reactedAt || ""))), reaction: r.reaction || "",
        reply: r.reply || "", name: r.name || "", reactedAt: r.reactedAt || null, card: card };
    });
  }
  function readReplyIds() {
    try { return JSON.parse(localStorage.getItem("surprise_reply_read_ids") || "[]"); } catch (e) { return []; }
  }
  function markRepliesRead(ids) {
    var set = {};
    readReplyIds().forEach(function (id) { set[id] = true; });
    (ids || []).forEach(function (id) { set[id] = true; });
    try { localStorage.setItem("surprise_reply_read_ids", JSON.stringify(Object.keys(set).slice(-1000))); } catch (e) {}
  }
  function renderInbox() {
    var host = document.getElementById("replies-inbox-list");
    if (!host) return;
    var read = {};
    readReplyIds().forEach(function (id) { read[id] = true; });
    var all = [];
    sentCards.forEach(function (c) { all = all.concat(replyEntries(c)); });
    all.sort(function (a,b) { return String(b.reactedAt || "").localeCompare(String(a.reactedAt || "")); });
    var unread = all.filter(function (e) { return !read[e.id]; }).length;
    var badge = document.getElementById("replies-unread-count");
    if (badge) badge.textContent = unread ? unread + " new" : "All read";
    var q = inboxQuery.trim().toLowerCase();
    var filtered = all.filter(function (e) {
      var c = e.card;
      if (inboxFilter === "replies" && !e.reply) return false;
      if (inboxFilter === "reactions" && !e.reaction) return false;
      if (inboxFilter === "group" && !(L && L.isWhatsAppGroup(c.group))) return false;
      if (!q) return true;
      var hay = [e.name,e.reply,c.recipientName,c.headline,c.senderName,
        L ? L.occasionById(c.occasion).label : "", L ? L.groupById(c.group).label : ""].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    if (!filtered.length) {
      host.innerHTML = '<div class="inbox-empty"><span>' + window.SurpriseIcons.icon("inbox") + '</span><strong>No replies here yet</strong><small>Reactions and messages will appear here.</small></div>';
      return;
    }
    var groups = [], bySlug = {};
    filtered.forEach(function (e) {
      if (!bySlug[e.card.slug]) { bySlug[e.card.slug] = { card: e.card, entries: [] }; groups.push(bySlug[e.card.slug]); }
      bySlug[e.card.slug].entries.push(e);
    });
    host.innerHTML = groups.map(function (g) {
      var c = g.card;
      var isGroup = L && L.isWhatsAppGroup(c.group);
      return '<article class="inbox-card">' +
        '<div class="inbox-card-head"><span class="inbox-motif">' + window.SurpriseIcons.motifIcon(c.motif || "mail") + '</span><div>' +
        '<strong>' + esc(c.recipientName || "Recipient") + '</strong>' +
        '<small>' + esc(L ? L.occasionById(c.occasion).label : c.occasion) + ' · ' +
        esc(isGroup ? "WhatsApp · " + L.groupById(c.group).label : L.groupById(c.group).label) +
        ' · ' + (c.openedAt ? "Opened " + esc(fmtDateTime(c.openedAt)) : "Not opened") +
        ' · ' + c.views + (c.views === 1 ? " open" : " opens") + '</small>' +
        '<small>“' + esc(c.headline || "") + '”</small></div>' +
        '<a class="btn btn-ghost btn-small" data-inbox-open="' + esc(c.slug) + '" href="' + esc(c.url) + '">Open card</a></div>' +
        g.entries.map(function (e) {
          var isNew = !read[e.id];
          return '<div class="inbox-reply' + (isNew ? " unread" : "") + '">' +
            '<span class="inbox-avatar">' + esc((e.name || "?").trim().charAt(0).toUpperCase() || "?") + '</span>' +
            '<div class="inbox-bubble"><div><strong>' + esc(e.name || (isGroup ? "Group member" : c.recipientName || "Recipient")) + '</strong> ' +
            '<span class="inbox-reaction">' + window.SurpriseIcons.reactionIcon(e.reaction) + '</span>' +
            (isNew ? '<span class="inbox-new">New</span>' : "") + '</div>' +
            (e.reply ? '<p>“' + esc(e.reply) + '”</p>' : '<p class="inbox-no-text">Reacted to your card</p>') +
            '<small>' + esc(fmtDateTime(e.reactedAt)) + '</small></div></div>';
        }).join("") + '</article>';
    }).join("");
    Array.prototype.forEach.call(host.querySelectorAll("[data-inbox-open]"), function (a) {
      a.addEventListener("click", function () {
        var slug = a.getAttribute("data-inbox-open");
        markRepliesRead(all.filter(function (e) { return e.card.slug === slug; }).map(function (e) { return e.id; }));
      });
    });
  }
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
      '<button class="dash-modal-x" type="button" data-delete-close aria-label="Close">' + window.SurpriseIcons.icon("x") + '</button></div>' +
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
      var row = document.querySelector("[data-delete-card]");
      var host = row && row.closest(".my-card,.inbox-card,article");
      if (host) { host.classList.add("ux-collapsing"); setTimeout(function () { renderSentList("Card deleted. Its link no longer works."); }, 380); }
      else renderSentList("Card deleted. Its link no longer works.");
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
    renderInbox();
    if (!cards.length) {
      list.innerHTML = note + '<p class="my-card-meta">No cards sent yet.</p>';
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
        (replyEntries(c).length ? '<div class="my-card-meta">' + window.SurpriseIcons.icon("inbox") + replyEntries(c).length +
          (replyEntries(c).length === 1 ? " reply" : " replies") + ' · latest ' + window.SurpriseIcons.reactionIcon(c.reaction) +
          (c.reactionName ? " from " + esc(c.reactionName) : "") + '</div>' : "") +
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
        b.innerHTML = window.SurpriseIcons.icon("check") + "Copied";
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
        savedSyncNote = "Synced to your account.";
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
        ? "On this device only for now."
        : "Sync unavailable. Kept on this device.";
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
    if (!saved.length) html += '<p class="my-card-meta">No kept cards yet.</p>';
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
      html += '<section class="replies-inbox" id="replies-inbox">' +
        '<div class="inbox-title"><span>' + window.SurpriseIcons.icon("inbox") + '</span><div><h2>Replies inbox</h2><small>Every reaction and message</small></div>' +
        '<span class="inbox-count" id="replies-unread-count">…</span></div>' +
        '<div class="inbox-tools"><input id="inbox-search" type="search" placeholder="Search name, group, reply…" aria-label="Search replies">' +
        '<button type="button" class="btn btn-ghost btn-small" id="inbox-mark-read">Mark all read</button></div>' +
        '<div class="inbox-filters" role="group" aria-label="Filter replies">' +
        [["all","","All"],["replies","message","Replies"],["reactions","heart","Reactions"],["group","users","Group cards"]].map(function (f) {
          return '<button type="button" data-inbox-filter="' + f[0] + '" class="' + (inboxFilter === f[0] ? "active" : "") + '" aria-pressed="' + (inboxFilter === f[0]) + '">' + (f[1] ? window.SurpriseIcons.icon(f[1]) : "") + f[2] + '</button>';
        }).join("") + '</div><div id="replies-inbox-list"><p class="my-card-meta">Loading replies…</p></div></section>' +
        '<h2 style="margin-top:26px">Cards you sent</h2>' +
        '<div id="my-sent-list"><p class="my-card-meta">Loading…</p></div>';
    } else if (!saved.length) {
      html += '<h2>' + window.SurpriseIcons.icon("inbox") + 'Replies inbox</h2><p class="my-card-meta">Log in to see every reply.</p>';
    }
    host.innerHTML = html;
    var search = document.getElementById("inbox-search");
    if (search) {
      search.value = inboxQuery;
      search.addEventListener("input", function () { inboxQuery = search.value; renderInbox(); });
    }
    Array.prototype.forEach.call(host.querySelectorAll("[data-inbox-filter]"), function (b) {
      b.addEventListener("click", function () {
        inboxFilter = b.getAttribute("data-inbox-filter");
        Array.prototype.forEach.call(host.querySelectorAll("[data-inbox-filter]"), function (x) {
          x.classList.toggle("active", x === b); x.setAttribute("aria-pressed", x === b);
        });
        renderInbox();
      });
    });
    var mark = document.getElementById("inbox-mark-read");
    if (mark) mark.addEventListener("click", function () {
      var ids = [];
      sentCards.forEach(function (c) { replyEntries(c).forEach(function (e) { ids.push(e.id); }); });
      markRepliesRead(ids); renderInbox();
    });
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
        if (list) list.innerHTML = '<p class="my-card-meta">Could not load.</p>';
        var inbox = document.getElementById("replies-inbox-list");
        if (inbox) inbox.innerHTML = '<p class="my-card-meta">Could not load replies.</p>';
      });
  }
  document.addEventListener("DOMContentLoaded", function () {
    render();
    if (window.CardAuth) window.CardAuth.onChange(render);
    window.addEventListener("surprise-card-created", function () { setTimeout(render, 400); });
  });
  window.SurpriseMyCards = { render: render };
})();
