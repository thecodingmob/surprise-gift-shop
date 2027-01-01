// Surprise!! free card account gate.
// Browsing and shuffling cards is free. Sending, downloading, copying
// or sharing a card needs a free account: one single modal popup
// (never nested) handles sign up / log in, then resumes the action.
(function () {
  "use strict";
  var KEY = "surprise_card_session";
  var EMAIL_KEY = "surprise_card_last_email";
  var session = null;
  var refreshPromise = null;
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
  function jwtExpiry(tokenValue) {
    try {
      var part = String(tokenValue || "").split(".")[1];
      if (!part) return 0;
      var json = atob(part.replace(/-/g, "+").replace(/_/g, "/"));
      var payload = JSON.parse(json);
      return payload.exp ? Number(payload.exp) * 1000 : 0;
    } catch (e) { return 0; }
  }
  function expiry() {
    if (!session) return 0;
    return Number(session.expiresAt || 0) || jwtExpiry(session.token);
  }
  function lastEmail() {
    try { return localStorage.getItem(EMAIL_KEY) || ""; } catch (e) { return ""; }
  }
  function rememberEmail(email) {
    try {
      if (email) localStorage.setItem(EMAIL_KEY, email);
    } catch (e) { /* private mode */ }
  }
  function user() {
    if (!session || !session.token) return null;
    // A legacy session with no refresh token and an expired access
    // token is signed out, whatever the chip used to say.
    if (!session.refreshToken && expiry() && expiry() <= Date.now()) return null;
    return session.user;
  }
  function token() { return session && session.token ? session.token : ""; }
  function readStored() {
    try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; }
  }
  // Another tab may have refreshed (rotating the refresh token) or
  // signed in/out. Always adopt the newest stored session before
  // using a refresh token: replaying a rotated token can revoke
  // the whole session family and sign out every tab.
  function adoptStored() {
    var stored = readStored();
    if (JSON.stringify(stored) !== JSON.stringify(session)) {
      session = stored;
      renderBars();
      listeners.forEach(function (fn) { try { fn(user()); } catch (e) {} });
    }
    return session;
  }
  function setSession(next) {
    session = next;
    try {
      if (next) {
        localStorage.setItem(KEY, JSON.stringify(next));
        if (next.user && next.user.email) rememberEmail(next.user.email);
      } else localStorage.removeItem(KEY);
    } catch (e) { /* private mode */ }
    renderBars();
    listeners.forEach(function (fn) { try { fn(user()); } catch (e) {} });
  }
  function clearStale() {
    if (session && session.user && session.user.email) rememberEmail(session.user.email);
    setSession(null);
  }
  // Refresh the access token before it expires (or on demand after a
  // 401). Resolves true when a usable session exists afterwards.
  function ensureFresh(force) {
    adoptStored();
    if (!session || !session.token) return Promise.resolve(false);
    var exp = expiry();
    if (!force && exp && exp - Date.now() > 5 * 60 * 1000) return Promise.resolve(true);
    if (!force && !exp && session.refreshToken) return Promise.resolve(true);
    if (!session.refreshToken) {
      if (exp && exp <= Date.now()) { clearStale(); return Promise.resolve(false); }
      return Promise.resolve(!force);
    }
    if (refreshPromise) return refreshPromise;
    var doRefresh = function () {
      adoptStored();
      if (!session || !session.refreshToken) return Promise.resolve(false);
      var expNow = expiry();
      if (!force && expNow && expNow - Date.now() > 5 * 60 * 1000) return Promise.resolve(true);
      var refreshToken = session.refreshToken;
      return fetch("/api/card-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ action: "refresh", refreshToken: refreshToken })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok || !body.token) throw new Error(body.error || "refresh failed");
        setSession({
          token: body.token,
          refreshToken: body.refreshToken || refreshToken,
          expiresAt: body.expiresAt || 0,
          user: body.user || (session && session.user)
        });
        return true;
      });
    }).catch(function () {
      // Offline refresh failure keeps a not-yet-expired session; a
      // rejected/expired one is cleared so the UI stops lying.
      if (exp && exp <= Date.now()) { clearStale(); return false; }
      return !force && !!session;
      }).then(function (ok) { return ok; });
    };
    // Serialize refresh across tabs of this browser where possible.
    if (navigator.locks && navigator.locks.request) {
      refreshPromise = navigator.locks.request("surprise-card-refresh", doRefresh)
        .catch(function () { return doRefresh(); });
    } else {
      refreshPromise = doRefresh();
    }
    refreshPromise = refreshPromise.then(function (ok) { refreshPromise = null; return ok; });
    return refreshPromise;
  }
  // Authenticated fetch: fresh token first, one refresh-and-retry on 401.
  function authFetch(url, options) {
    options = options || {};
    function attempt() {
      var opts = Object.assign({}, options);
      opts.headers = Object.assign({}, options.headers || {}, {
        Authorization: "Bearer " + token()
      });
      return fetch(url, opts);
    }
    return ensureFresh(false).then(function () {
      return attempt().then(function (r) {
        if (r.status !== 401 || !session || !session.refreshToken) {
          if (r.status === 401) clearStale();
          return r;
        }
        return ensureFresh(true).then(function (ok) {
          if (!ok) return r;
          return attempt().then(function (r2) {
            if (r2.status === 401) clearStale();
            return r2;
          });
        });
      });
    });
  }
  function onChange(fn) { listeners.push(fn); }

  function renderBars() {
    Array.prototype.forEach.call(document.querySelectorAll(".card-account-bar"), function (bar) {
      var u = user();
      if (u) {
        bar.innerHTML = '<span class="account-chip"><span class="account-line">' + window.SurpriseIcons.icon("mail") + 'Signed in on this device as <strong>' +
          esc(u.name || u.email) + '</strong></span><span class="account-line account-email">' + esc(u.email) + "</span>" +
          '<small>Cards you sent sync to any device where you log in with this email.</small>' +
          '<button type="button" class="btn btn-ghost btn-small account-signout" data-card-signout>Sign out</button></span>';
      } else {
        bar.innerHTML = '<span class="account-chip">Free cards, free account. Log in with the same email on any device to see cards you sent.</span>' +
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
      '<button type="button" class="card-auth-close" data-auth-close aria-label="Close">' + window.SurpriseIcons.icon("x") + '</button>' +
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
      '<p class="card-auth-forgot-row" data-forgot-row hidden>' +
      '<button type="button" class="btn btn-ghost btn-small" data-auth-forgot>Forgot password?</button></p>' +
      '<button type="submit" class="btn btn-rose btn-block" id="card-auth-submit" style="min-height:52px">Create free account</button>' +
      '<p class="card-auth-forgot-row" data-back-row hidden>' +
      '<button type="button" class="btn btn-ghost btn-small" data-auth-back>Back to log in</button></p>' +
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
    modal.querySelector("[data-auth-forgot]").addEventListener("click", function () { setTab("forgot"); });
    modal.querySelector("[data-auth-back]").addEventListener("click", function () { setTab("login"); });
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
    if (tab !== "signup" && tab !== "login" && tab !== "forgot") tab = "signup";
    modal.setAttribute("data-tab", tab);
    Array.prototype.forEach.call(modal.querySelectorAll("[data-auth-tab]"), function (btn) {
      var active = btn.getAttribute("data-auth-tab") === tab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    modal.querySelector(".card-auth-tabs").hidden = tab === "forgot";
    modal.querySelector("[data-name-field]").hidden = tab !== "signup";
    modal.querySelector("#card-auth-password").closest(".field").hidden = tab === "forgot";
    modal.querySelector("[data-forgot-row]").hidden = tab !== "login";
    modal.querySelector("[data-back-row]").hidden = tab !== "forgot";
    modal.querySelector("#card-auth-password").autocomplete = tab === "signup" ? "new-password" : "current-password";
    modal.querySelector("#card-auth-submit").textContent =
      tab === "signup" ? "Create free account" :
      tab === "forgot" ? "Send reset link" : "Log in";
    modal.querySelector("#card-auth-title").textContent =
      tab === "signup" ? "Create your free account to send this card" :
      tab === "forgot" ? "Reset your password" :
      "Welcome back, log in to send your card";
    modal.querySelector(".card-auth-benefit").textContent = tab === "forgot"
      ? "Enter your account email and we will send you a link to choose a new password."
      : "Send your card with one link and track when it is opened. Your email is never shown to the recipient.";
    showError("");
    showOk("");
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
    if (window.SurpriseCaptcha) window.SurpriseCaptcha.attach(modal.querySelector("#card-auth-form"));
    if (action) pending = action;
    lastFocus = document.activeElement;
    setTab(tab === "login" || tab === "forgot" ? tab : "signup");
    showOk("");
    var emailInput = modal.querySelector("#card-auth-email");
    if (!emailInput.value && lastEmail()) emailInput.value = lastEmail();
    modal.hidden = false;
    document.body.classList.add("card-auth-open");
    var first = modal.querySelector(tab === "signup" ? "#card-auth-name" : "#card-auth-email");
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
      action: tab === "signup" ? "sender-signup" : tab === "forgot" ? "request-reset" : "sender-login",
      name: modal.querySelector("#card-auth-name").value.trim(),
      email: modal.querySelector("#card-auth-email").value.trim(),
      password: modal.querySelector("#card-auth-password").value
    };
    if (tab === "signup" && !payload.name) return showError("Add your name so your person knows who sent the card.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payload.email)) return showError("Enter a valid email address.");
    if (tab !== "forgot" && payload.password.length < 8) return showError("Password must be at least 8 characters.");
    showError("");
    var form = modal.querySelector("#card-auth-form");
    var btn = modal.querySelector("#card-auth-submit");
    btn.disabled = true;
    btn.textContent = tab === "signup" ? "Creating your account…" :
      tab === "forgot" ? "Sending reset link…" : "Logging you in…";
    var captchaReady = window.SurpriseCaptcha
      ? window.SurpriseCaptcha.tokenFor(form)
      : Promise.resolve("");
    captchaReady.then(function (token) {
      payload.captchaToken = token;
      return fetch("/api/card-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok) throw new Error(body.error || "Something went wrong. Please try again.");
        return body;
      });
    }).then(function (body) {
      if (tab === "forgot") {
        showOk(body.message || "If an account exists for that email, a password reset link is on its way. Check your inbox and spam folder.");
        return;
      }
      if (!body.token) {
        showOk(body.message || "Check your email to confirm your account, then log in.");
        setTab("login");
        return;
      }
      setSession({
        token: body.token, refreshToken: body.refreshToken || "",
        expiresAt: body.expiresAt || 0, user: body.user
      });
      close();
      if (window.SurpriseUpdateCheck) window.SurpriseUpdateCheck.check();
      var action = pending;
      pending = null;
      if (action) action();
    }).catch(function (err) {
      showError(err.message);
    }).then(function () {
      if (window.SurpriseCaptcha) window.SurpriseCaptcha.reset(form);
      btn.disabled = false;
      var nowTab = modal.getAttribute("data-tab");
      btn.textContent = nowTab === "login" ? "Log in" :
        nowTab === "forgot" ? "Send reset link" : "Create free account";
    });
  }

  // Gate an action behind the free account. Signed in: run now.
  // Signed out: one modal pops up, action resumes after signup/login.
  function requireAuth(action) {
    if (!session || !session.token) {
      open(lastEmail() ? "login" : "signup", action);
      return false;
    }
    ensureFresh(false).then(function (ok) {
      if (ok && user()) action();
      else open("login", action);
    });
    return true;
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
    var oldToken = token();
    setSession(null);
    pending = null;
    if (oldToken) {
      fetch("/api/card-auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json", Accept: "application/json",
          Authorization: "Bearer " + oldToken
        },
        body: JSON.stringify({ action: "logout" })
      }).catch(function () { /* local sign-out already done */ });
    }
  }

  // Keep every tab of this browser in step: login, logout and
  // token rotation in one tab update the others immediately.
  window.addEventListener("storage", function (e) {
    if (e.key === KEY) adoptStored();
  });
  function updateName(name) {
    if (!user() || !name || (session.user && session.user.name === name)) return Promise.resolve(false);
    return authFetch("/api/card-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ action: "update-name", name: name })
    }).then(function (r) {
      if (!r.ok) return false;
      adoptStored();
      if (session && session.user) { session.user.name = name; setSession(session); }
      return true;
    }).catch(function () { return false; });
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-card-signup]")) open("signup");
    else if (e.target.closest("[data-card-login]")) open("login");
    else if (e.target.closest("[data-card-signout]")) signOut();
  });
  document.addEventListener("DOMContentLoaded", function () {
    renderBars();
    var params = new URLSearchParams(location.search);
    if (!user() && (params.get("signup") === "1" || params.get("login") === "1" || params.get("forgot") === "1")) {
      open(params.get("forgot") === "1" ? "forgot" : params.get("login") === "1" ? "login" : "signup");
    }
    // Legacy sessions (access token only, already expired) are
    // cleared immediately so the signed-in chip never lies, and the
    // login modal prompts once with the email prefilled. Sessions
    // with a refresh token renew silently and stay signed in.
    if (session && session.token && !session.refreshToken && expiry() && expiry() <= Date.now()) {
      clearStale();
      var prompted = false;
      try {
        prompted = !!sessionStorage.getItem("surprise_card_relogin_prompted");
        sessionStorage.setItem("surprise_card_relogin_prompted", "1");
      } catch (e) { /* private mode */ }
      if (!prompted && (!modal || modal.hidden)) {
        setTimeout(function () { if (!user()) open("login"); }, 400);
      }
    } else if (session && session.token) {
      ensureFresh(false);
    }
  });

  window.CardAuth = {
    user: user, token: token, open: open, close: close,
    requireAuth: requireAuth, promptOnce: promptOnce,
    signOut: signOut, onChange: onChange,
    ensureFresh: ensureFresh, authFetch: authFetch, updateName: updateName, adoptStored: adoptStored
  };
})();
