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
  function render() {
    var host = document.getElementById("my-cards");
    if (!host) return;
    var saved = L ? L.savedCards() : [];
    var user = window.CardAuth && window.CardAuth.user();
    var html = "";
    if (saved.length) {
      html += '<h2>Saved on this phone</h2><p class="my-card-meta">Cards sent to you, kept here so the memory does not disappear in chat.</p>' +
        saved.map(function (c) {
          return '<div class="my-card-row"><div><strong>' + esc(c.headline || "Your card") + '</strong>' +
            '<div class="my-card-meta">From ' + esc(c.senderName || "someone") + " · " +
            esc(L.formatCardDate(c.createdAt)) + '</div></div>' +
            '<div class="my-card-actions"><a class="btn btn-rose btn-small" href="' + esc(c.url) + '">Open</a>' +
            '<button type="button" class="btn btn-ghost btn-small" data-remove-saved="' + esc(c.slug) + '">Remove</button></div></div>';
        }).join("");
    }
    if (user) {
      html += '<h2 style="margin-top:26px">Cards you sent</h2><div id="my-sent-list"><p class="my-card-meta">Loading your cards…</p></div>';
    } else if (!saved.length) {
      html = '<h2>Your cards, kept</h2><p class="my-card-meta">Create a free account and every card you send is kept here with its opens, so you can revisit the memory anytime.</p>';
    }
    host.innerHTML = html;
    Array.prototype.forEach.call(host.querySelectorAll("[data-remove-saved]"), function (b) {
      b.addEventListener("click", function () {
        if (L) L.removeSavedCard(b.getAttribute("data-remove-saved"));
        render();
      });
    });
    if (!user) return;
    fetch("/api/cards?action=mine", {
      headers: { Accept: "application/json", Authorization: "Bearer " + window.CardAuth.token() }
    }).then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (body) {
        var list = document.getElementById("my-sent-list");
        if (!list) return;
        var cards = body.cards || [];
        if (!cards.length) {
          list.innerHTML = '<p class="my-card-meta">No cards sent yet. Your first one will live here.</p>';
          return;
        }
        list.innerHTML = cards.map(function (c, i) {
          return '<div class="my-card-row"><div><strong>' + esc(c.headline) + '</strong>' +
            '<div class="my-card-meta">For ' + esc(c.recipientName) + " · " + esc(L.formatCardDate(c.createdAt)) +
            " · " + c.views + (c.views === 1 ? " open" : " opens") +
            (c.memoryLine ? " · with your memory line" : "") + '</div>' +
            '<div class="my-card-meta">' + (c.openedAt
              ? "Opened " + esc(fmtDateTime(c.openedAt))
              : "Not opened yet") + '</div>' +
            (c.reaction ? '<div class="my-card-meta">' + esc(c.reaction) +
              (c.reactionName ? " from " + esc(c.reactionName) : "") +
              (c.reactedAt ? " · " + esc(fmtDateTime(c.reactedAt)) : "") +
              (c.reactionReply ? '<br>“' + esc(c.reactionReply) + '”' : "") + '</div>' : "") +
            '</div>' +
            '<div class="my-card-actions">' +
            '<a class="btn btn-rose btn-small" href="' + esc(c.url) + '">Open</a>' +
            '<button type="button" class="btn btn-ghost btn-small" data-copy-card="' + i + '">Copy link</button>' +
            '<button type="button" class="btn btn-ghost btn-small" data-keepsake="' + i + '">Keepsake</button>' +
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
              occasionLabel: "Christmas card"
            });
          });
        });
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
