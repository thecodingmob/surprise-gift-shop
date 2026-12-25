// Surprise!! free card account gate.
// Browsing and shuffling cards is free. Sending, downloading, copying
// or sharing a card needs a free account: one single modal popup
// (never nested) handles sign up / log in, then resumes the action.
(function () {
  "use strict";
  var KEY = "surprise_card_session";
  var session = null;
  try { session = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { session = null; }
  var pending = null;       // function to resume after auth
  var listeners = [];
  var modal = null;
  var lastFocus = null;

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>\"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function user() { return session && session.token ? session.user : null; }
  function token() { return session && session.token ? session.token : ""; }
  function setSession(next) {
    if (next && next.token && !next.validatedAt) next.validatedAt = Date.now();
    session = next;
    try {
      if (next) localStorage.setItem(KEY, JSON.stringify(next));
      else localStorage.removeItem(KEY);
    } catch (e) { /* private mode */ }
    renderBars();
    listeners.forEach(function (fn) { try { fn(user()); } catch (e) {} });
  }
  function onChange(fn) { listeners.push(fn); }

  function renderBars() {
    Array.prototype.forEach.call(document.querySelectorAll(".card-account-bar"), function (bar) {
      var u = user();
      if (u) {
        bar.innerHTML = '<span class="account-chip">💌 Signed in as <strong>' +
          esc(u.name || u.email) + "</strong> · " + esc(u.email) + "</span>" +
          '<button type="button" class="btn btn-ghost btn-small" data-card-signout>Sign out</button>';
      } else {
        bar.innerHTML = '<span class="account-chip">Free cards, free account. Sign up to send and track your cards.</span>' +
          '<button type="button" class="btn btn-rose btn-small" data-card-signup>Create free account</button>' +
          '<button type="button" class="btn btn-ghost btn-small" data-card-login>Log in</button>';
      }
    });
  }

  function buildModal() {
    if (modal) return modal;
    modal = document.createElement("div");
    modal.className = "card-auth-overlay";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="card-auth-modal" role="dialog" aria-modal="true" aria-labelledby="card-auth-title">' +
      '<button type="button" class="card-auth-close" data-auth-close aria-label="Close">&times;</button>' +
      '<p class="eyebrow">Free Surprise!! account</p>' +
      '<h2 id="card-auth-title">Create your free account to send this card</h2>' +
      '<p class="card-auth-benefit">Send your card with one link and track when it is opened. ' +
      'Your email is never shown to the recipient.</p>' +
      '<div class="card-auth-tabs" role="tablist">' +
      '<button type="button" role="tab" data-auth-tab="signup" aria-selected="true">Create account</button>' +
      '<button type="button" role="tab" data-auth-tab="login" aria-selected="false">Log in</button></div>' +
      '<form id="card-auth-form" novalidate>' +
      '<div class="field" data-name-field><label for="card-auth-name">Your name</label>' +
      '<input id="card-auth-name" type="text" maxlength="60" autocomplete="name" placeholder="e.g. Goodness"></div>' +
      '<div class="field"><label for="card-auth-email">Email</label>' +
      '<input id="card-auth-email" type="email" maxlength="160" autocomplete="email" placeholder="you@example.com"></div>' +
      '<div class="field"><label for="card-auth-password">Password</label>' +
      '<input id="card-auth-password" type="password" autocomplete="current-password" placeholder="At least 8 characters"></div>' +
      '<div class="notice error" id="card-auth-error" hidden></div>' +
      '<div class="notice ok" id="card-auth-ok" hidden></div>' +
      '<button type="submit" class="btn btn-rose btn-block" id="card-auth-submit" style="min-height:52px">Create free account</button>' +
      '<p class="privacy-note">Free forever for cards. No shop needed. ' +
      'Already have a vendor or admin account? Log in with the same email and password.</p>' +
      "</form></div>";
    document.body.appendChild(modal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.hasAttribute("data-auth-close")) close();
    });
    Array.prototype.forEach.call(modal.querySelectorAll("[data-auth-tab]"), function (btn) {
      btn.addEventListener("click", function () { setTab(btn.getAttribute("data-auth-tab")); });
    });
    modal.querySelector("#card-auth-form").addEventListener("submit", submit);
    modal.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
      if (e.key === "Tab") trapTab(e);
    });
    return modal;
  }
  function trapTab(e) {
    var focusables = modal.querySelectorAll("button:not([disabled]), input:not([disabled])");
    var list = Array.prototype.filter.call(focusables, function (el) { return el.offsetParent !== null; });
    if (!list.length) return;
    var first = list[0], last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function setTab(tab) {
    modal.setAttribute("data-tab", tab);
    Array.prototype.forEach.call(modal.querySelectorAll("[data-auth-tab]"), function (btn) {
      var active = btn.getAttribute("data-auth-tab") === tab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    modal.querySelector("[data-name-field]").hidden = tab !== "signup";
    modal.querySelector("#card-auth-password").autocomplete = tab === "signup" ? "new-password" : "current-password";
    modal.querySelector("#card-auth-submit").textContent = tab === "signup" ? "Create free account" : "Log in";
    modal.querySelector("#card-auth-title").textContent = tab === "signup"
      ? "Create your free account to send this card"
      : "Welcome back, log in to send your card";
    showError("");
  }
  function showError(text) {
    var el = modal.querySelector("#card-auth-error");
    el.textContent = text || "";
    el.hidden = !text;
  }
  function showOk(text) {
    var el = modal.querySelector("#card-auth-ok");
    el.textContent = text || "";
    el.hidden = !text;
  }
  function open(tab, action) {
    buildModal();
    if (action) pending = action;
    lastFocus = document.activeElement;
    setTab(tab === "login" ? "login" : "signup");
    showOk("");
    modal.hidden = false;
    document.body.classList.add("card-auth-open");
    var first = modal.querySelector(tab === "login" ? "#card-auth-email" : "#card-auth-name");
    setTimeout(function () { first.focus(); }, 30);
  }
  function close() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("card-auth-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function submit(e) {
    e.preventDefault();
    var tab = modal.getAttribute("data-tab") || "signup";
    var payload = {
      action: tab === "signup" ? "sender-signup" : "sender-login",
      name: modal.querySelector("#card-auth-name").value.trim(),
      email: modal.querySelector("#card-auth-email").value.trim(),
      password: modal.querySelector("#card-auth-password").value
    };
    if (tab === "signup" && !payload.name) return showError("Add your name so your person knows who sent the card.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payload.email)) return showError("Enter a valid email address.");
    if (payload.password.length < 8) return showError("Password must be at least 8 characters.");
    showError("");
    var btn = modal.querySelector("#card-auth-submit");
    btn.disabled = true;
    btn.textContent = tab === "signup" ? "Creating your account…" : "Logging you in…";
    fetch("/api/card-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok) throw new Error(body.error || "Something went wrong. Please try again.");
        return body;
      });
    }).then(function (body) {
      if (!body.token) {
        showOk(body.message || "Check your email to confirm your account, then log in.");
        setTab("login");
        return;
      }
      setSession({ token: body.token, user: body.user });
      close();
      var action = pending;
      pending = null;
      if (action) action();
    }).catch(function (err) {
      showError(err.message);
    }).then(function () {
      btn.disabled = false;
      btn.textContent = (modal.getAttribute("data-tab") === "login") ? "Log in" : "Create free account";
    });
  }

  // Gate an action behind the free account. Signed in: run now.
  // Signed out: one modal pops up, action resumes after signup/login.
  function requireAuth(action) {
    if (user()) { action(); return true; }
    open("signup", action);
    return false;
  }
  // Gentle once-per-session prompt after the visitor starts playing
  // with cards, so the signup ask lands before the send moment.
  function promptOnce() {
    if (user()) return;
    try {
      if (sessionStorage.getItem("surprise_card_prompted")) return;
      sessionStorage.setItem("surprise_card_prompted", "1");
    } catch (e) { return; }
    setTimeout(function () { if (!user() && (!modal || modal.hidden)) open("signup"); }, 600);
  }
  function signOut() {
    setSession(null);
    pending = null;
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-card-signup]")) open("signup");
    else if (e.target.closest("[data-card-login]")) open("login");
    else if (e.target.closest("[data-card-signout]")) signOut();
  });
  document.addEventListener("DOMContentLoaded", function () {
    renderBars();
    var params = new URLSearchParams(location.search);
    if (!user() && (params.get("signup") === "1" || params.get("login") === "1")) {
      open(params.get("login") === "1" ? "login" : "signup");
    }
    // Validate the stored session at most once a day instead of on
    // every page view; gated actions still fail safely on a 401.
    var validatedAt = session && session.validatedAt ? session.validatedAt : 0;
    if (token() && Date.now() - validatedAt > 24 * 60 * 60 * 1000) {
      fetch("/api/card-auth", { headers: { Authorization: "Bearer " + token(), Accept: "application/json" } })
        .then(function (r) {
          if (r.status === 401) { setSession(null); return null; }
          return r.ok ? r.json() : null;
        })
        .then(function (body) {
          if (body && body.user) setSession({ token: token(), user: body.user });
        })
        .catch(function () { /* keep session offline */ });
    }
  });

  window.CardAuth = {
    user: user, token: token, open: open, close: close,
    requireAuth: requireAuth, promptOnce: promptOnce,
    signOut: signOut, onChange: onChange
  };
})();
