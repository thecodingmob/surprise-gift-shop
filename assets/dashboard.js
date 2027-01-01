// Surprise!! dashboards: vendor self-signup on dashboard.html,
// locked admin sign-in/sign-up + admin UI on admin.html (/admin).
// Live mode uses /api/* (Supabase) when configured; otherwise a clearly
// labelled local test/demo mode stored in this browser only.
(function () {
  "use strict";
  var S = window.Surprise;
  var root = document.getElementById("dashboard-root");
  var PAGE_MODE = (document.body && document.body.getAttribute("data-dashboard-mode")) ||
    (/\/admin(\.html)?$/.test(location.pathname) ? "admin" : "vendor");
  var ADMIN_PAGE = PAGE_MODE === "admin";
  var SESSION_KEY = "surprise_session_v1";
  var CATEGORIES = ["Clothes", "Bags & luggage", "Jewellery & accessories", "Perfumes & sprays", "Gifts & plush", "Gadgets & lifestyle", "Cakes & snacks", "Other"];

  var state = {
    mode: "demo", // or "live"
    session: null, // {token,email,role,vendorId}
    db: null, // {vendors,products,combos,users?}
    tab: "overview",
    cardStats: null, // admin card usage from /api/cards?action=stats
    cardStatsError: "",
    cardStatsState: "idle", // idle | loading | done | error
    filters: { vendorStatus: "all", productQ: "", productVendor: "all", comboQ: "" },
    keepFocus: null,
    modal: null, // {entity, id, confirmDelete, error, busy, draft, trigger}
    modalFocus: false,
    notice: null // {type,text}
  };

  function esc(v) { return S.esc(v); }
  function uid(prefix) { return prefix + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function slugify(name) {
    return String(name || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || uid("vendor");
  }
  function demoHash(text) {
    var h = 5381, s = "surprise-demo::" + text;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return "demo$" + h.toString(16);
  }
  function notice(type, text, link) {
    state.notice = { type: type, text: text, linkHref: link && link.href, linkText: link && link.text };
  }
  function noticeHtml() {
    if (!state.notice) return "";
    return '<div class="notice ' + esc(state.notice.type) + '" role="status"><span>' + esc(state.notice.text) +
      (state.notice.linkHref ? ' <a href="' + esc(state.notice.linkHref) + '">' + esc(state.notice.linkText || "View") + "</a>" : "") +
      '</span><button type="button" class="notice-close" data-notice-close aria-label="Dismiss">' + window.SurpriseIcons.icon("x") + '</button></div>';
  }
  var APP_VERSION = (document.querySelector('meta[name="surprise-version"]') || {}).content || "unknown";
  var lastDiagnostic = null;
  try { lastDiagnostic = JSON.parse(localStorage.getItem("surprise_last_upload_diagnostic") || "null"); } catch (e) {}
  function recordDiagnostic(step, err, extra) {
    lastDiagnostic = Object.assign({
      step: step,
      code: (err && err.code) || "unknown",
      status: (err && err.status) || 0,
      requestId: (err && err.requestId) || "",
      message: String((err && err.message) || err || "").slice(0, 240),
      version: APP_VERSION,
      time: new Date().toISOString(),
      online: navigator.onLine !== false,
      products: state.db && state.db.products ? state.db.products.length : null
    }, extra || {});
    try { localStorage.setItem("surprise_last_upload_diagnostic", JSON.stringify(lastDiagnostic)); } catch (e) {}
    return lastDiagnostic;
  }
  function diagnosticText() {
    if (!lastDiagnostic) return "";
    return "Surprise diagnostic " + JSON.stringify(lastDiagnostic);
  }
  function shopLinkFor(vendorId) {
    var vendor = state.db && state.db.vendors.filter(function (v) { return String(v.id) === String(vendorId); })[0];
    if (!vendor) vendor = myVendor();
    return vendor ? "/vendors/" + encodeURIComponent(vendor.slug || vendor.id) + "?fresh=" + Date.now() + "#products" : "/shop.html?fresh=" + Date.now();
  }
  function isAdmin() { return state.session && state.session.role === "admin"; }
  function myVendor() {
    if (!state.session || !state.db) return null;
    return state.db.vendors.filter(function (v) { return String(v.id) === String(state.session.vendorId); })[0] || null;
  }
  function visibleVendors() { return isAdmin() ? state.db.vendors : state.db.vendors.filter(function (v) { return String(v.id) === String(state.session.vendorId); }); }
  function visibleProducts() { return isAdmin() ? state.db.products : state.db.products.filter(function (p) { return String(p.vendorId) === String(state.session.vendorId); }); }
  function visibleCombos() { return isAdmin() ? state.db.combos : state.db.combos.filter(function (c) { return String(c.vendorId) === String(state.session.vendorId); }); }

  // ---------- Demo store ----------
  function seedDemo() {
    var db = JSON.parse(JSON.stringify(window.SEED));
    db.users = [{ email: "admin@surprise.test", passwordHash: demoHash("surprise-admin"), role: "admin", vendorId: null }];
    return db;
  }
  function loadDemo() {
    try {
      var raw = localStorage.getItem(S.DEMO_KEY);
      state.db = raw ? JSON.parse(raw) : seedDemo();
    } catch (e) { state.db = seedDemo(); }
    if (!state.db.users) state.db.users = seedDemo().users;
    saveDemo();
  }
  function saveDemo() { try { localStorage.setItem(S.DEMO_KEY, JSON.stringify(state.db)); } catch (e) {} }

  // ---------- API helpers ----------
  var refreshPromise = null;
  function jwtExpiry(tokenValue) {
    try {
      var part = String(tokenValue || "").split(".")[1];
      if (!part) return 0;
      var payload = JSON.parse(atob(part.replace(/-/g, "+").replace(/_/g, "/")));
      return payload.exp ? Number(payload.exp) * 1000 : 0;
    } catch (e) { return 0; }
  }
  function sessionExpiry() {
    if (!state.session) return 0;
    return Number(state.session.expiresAt || 0) || jwtExpiry(state.session.token);
  }
  function rememberEmail() {
    try {
      if (state.session && state.session.email) {
        localStorage.setItem("surprise_dash_last_email", state.session.email);
      }
    } catch (e) {}
  }
  function clearStaleSession() {
    rememberEmail();
    state.session = null;
    persistSession();
  }
  // Renew the access token from the rotating refresh token so a
  // login survives days, not one hour. Legacy sessions without a
  // refresh token clear once expired instead of pretending.
  function adoptStoredSession() {
    try {
      var stored = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      if (JSON.stringify(stored) !== JSON.stringify(state.session)) {
        state.session = stored;
        if (typeof render === "function" && state.db) render();
      }
    } catch (e) {}
  }
  function ensureFresh(force) {
    adoptStoredSession();
    if (!state.session || !state.session.token || state.session.token === "demo") {
      return Promise.resolve(!!state.session);
    }
    var exp = sessionExpiry();
    if (!force && exp && exp - Date.now() > 5 * 60 * 1000) return Promise.resolve(true);
    if (!state.session.refreshToken) {
      if (exp && exp <= Date.now()) { clearStaleSession(); return Promise.resolve(false); }
      return Promise.resolve(!force);
    }
    if (refreshPromise) return refreshPromise;
    var doRefresh = function () {
      adoptStoredSession();
      if (!state.session || !state.session.refreshToken) return Promise.resolve(false);
      var expNow = sessionExpiry();
      if (!force && expNow && expNow - Date.now() > 5 * 60 * 1000) return Promise.resolve(true);
      var refreshToken = state.session.refreshToken;
      return fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        action: "refresh", refreshToken: refreshToken,
        context: ADMIN_PAGE ? "admin" : "vendor"
      })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok || !body.token) throw new Error(body.error || "refresh failed");
        state.session = Object.assign({}, state.session, body.user, {
          token: body.token,
          refreshToken: body.refreshToken || refreshToken,
          expiresAt: body.expiresAt || 0
        });
        persistSession();
        return true;
      });
    }).catch(function () {
      if (exp && exp <= Date.now()) { clearStaleSession(); return false; }
      return !force && !!state.session;
      });
    };
    if (navigator.locks && navigator.locks.request) {
      refreshPromise = navigator.locks.request("surprise-dash-refresh", doRefresh)
        .catch(function () { return doRefresh(); });
    } else refreshPromise = doRefresh();
    refreshPromise = refreshPromise.then(function (ok) { refreshPromise = null; return ok; });
    return refreshPromise;
  }
  function rawApi(path, options) {
    options = options || {};
    var timeoutMs = options.timeoutMs || 45000;
    delete options.timeoutMs;
    var controller = window.AbortController ? new AbortController() : null;
    var timer = null;
    if (controller) {
      options.signal = controller.signal;
      timer = setTimeout(function () { controller.abort(); }, timeoutMs);
    }
    options.headers = Object.assign({ "Content-Type": "application/json", Accept: "application/json" }, options.headers || {});
    if (state.session && state.session.token) options.headers.Authorization = "Bearer " + state.session.token;
    options.cache = "no-store";
    return fetch(path, options).then(function (r) {
      if (timer) clearTimeout(timer);
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok) {
          var err = new Error(body.error || ("Request failed (" + r.status + ")"));
          err.status = r.status;
          err.code = body.code || ("http_" + r.status);
          err.requestId = body.requestId || "";
          throw err;
        }
        return body;
      });
    }).catch(function (err) {
      if (timer) clearTimeout(timer);
      if (err && err.name === "AbortError") {
        var timeoutErr = new Error("This is taking too long. Your draft is saved on this phone. Check your network, then tap Retry save. Do not add the same product again until you check your list.");
        timeoutErr.code = "timeout";
        throw timeoutErr;
      }
      if (err && !err.status && /failed to fetch|network/i.test(err.message || "")) {
        var netErr = new Error("Network problem. Your draft is saved on this phone. Check your data connection, then tap Retry save.");
        netErr.code = "network";
        throw netErr;
      }
      throw err;
    });
  }
  function api(path, options) {
    // Auth endpoints themselves do not need a fresh token first.
    var isAuthCall = path.indexOf("/api/auth") === 0 &&
      options && options.method === "POST";
    if (isAuthCall || !state.session || state.session.token === "demo") {
      return rawApi(path, options);
    }
    return ensureFresh(false).then(function () {
      return rawApi(path, options).catch(function (err) {
        if (err.status !== 401 || !state.session || !state.session.refreshToken) throw err;
        return ensureFresh(true).then(function (ok) {
          if (!ok) throw err;
          return rawApi(path, options);
        });
      });
    });
  }
  function sessionFromBody(body) {
    return Object.assign({}, body.user, {
      token: body.token,
      refreshToken: body.refreshToken || "",
      expiresAt: body.expiresAt || 0
    });
  }
  function loadLive() {
    return api("/api/auth?fresh=" + Date.now(), { method: "GET" }).then(function (body) {
      state.session = Object.assign({}, state.session, body.user);
      state.db = body.db;
      persistSession();
    });
  }
  function persistSession() {
    try {
      if (state.session) localStorage.setItem(SESSION_KEY, JSON.stringify(state.session));
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }
  function restoreSession() {
    try { state.session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch (e) { state.session = null; }
  }
  window.addEventListener("storage", function (e) {
    if (e.key === SESSION_KEY) adoptStoredSession();
  });

  // ---------- Mutations ----------
  function mutate(entity, action, data, options) {
    options = options || {};
    if (state.mode === "live") {
      var payload = JSON.stringify({ entity: entity, action: action, data: data });
      return api("/api/manage", { method: "POST", timeoutMs: 60000, body: payload })
        .then(function (result) {
          if (S.clearPublicDataCache) S.clearPublicDataCache();
          // Save already succeeded. A refresh failure must not make the
          // vendor retry and create a duplicate. Bulk saves refresh once
          // at the end instead of reloading the whole catalogue per item.
          if (options.skipRefresh) return result;
          return loadLive().then(function () { return result; }).catch(function () {
            result.refreshFailed = true;
            return result;
          });
        }).catch(function (err) {
          recordDiagnostic("manage_" + entity + "_" + action, err, {
            payloadKB: Math.round(payload.length / 1024),
            photoKB: data && data.image ? Math.round(String(data.image).length / 1024) : 0,
            category: data && data.category || "",
            pricePresent: !!(data && data.price !== null && data.price !== undefined && data.price !== "")
          });
          throw err;
        });
    }
    return Promise.resolve().then(function () {
      var list = state.db[entity + "s"] || state.db[entity];
      if (entity === "vendor") list = state.db.vendors;
      if (entity === "product") list = state.db.products;
      if (entity === "combo") list = state.db.combos;
      var demoResult = { ok: true, record: data };
      if (action === "create") {
        if (entity === "product" || entity === "combo") {
          var originalName = data.name;
          var taken = function (n) {
            return list.some(function (x) {
              return String(x.vendorId) === String(data.vendorId) &&
                String(x.name).toLowerCase() === String(n).toLowerCase();
            });
          };
          if (taken(data.name)) {
            for (var suffix = 2; suffix <= 10; suffix++) {
              var candidate = originalName + " (" + suffix + ")";
              if (!taken(candidate)) { data.name = candidate; break; }
            }
            if (data.name !== originalName) demoResult.renamedFrom = originalName;
          }
        }
        list.push(data);
      }
      else if (action === "update") {
        var i = list.findIndex(function (x) { return String(x.id) === String(data.id); });
        if (i >= 0) list[i] = Object.assign({}, list[i], data);
      } else if (action === "delete") {
        var j = list.findIndex(function (x) { return String(x.id) === String(data.id); });
        if (j >= 0) list.splice(j, 1);
        if (entity === "vendor") {
          state.db.products = state.db.products.filter(function (p) { return String(p.vendorId) !== String(data.id); });
          state.db.combos = state.db.combos.filter(function (c) { return String(c.vendorId) !== String(data.id); });
        }
      }
      saveDemo();
      if (S.clearPublicDataCache) S.clearPublicDataCache();
      return demoResult;
    });
  }

  // ---------- Auth ----------
  function doLogin(email, password, captchaToken) {
    if (state.mode === "live") {
      return api("/api/auth", { method: "POST", body: JSON.stringify({ action: ADMIN_PAGE ? "admin-login" : "login", email: email, password: password, captchaToken: captchaToken || "" }) })
        .then(function (body) {
          if (ADMIN_PAGE && body.user.role !== "admin") throw new Error("This account is not an admin. Vendors log in on the vendor dashboard.");
          if (!ADMIN_PAGE && body.user.role === "admin") throw new Error("Admin accounts sign in at /admin, not the vendor dashboard.");
          state.session = sessionFromBody(body); persistSession(); return loadLive();
        });
    }
    var user = state.db.users.filter(function (u) { return u.email === email.toLowerCase(); })[0];
    if (!user || user.passwordHash !== demoHash(password)) return Promise.reject(new Error("Wrong email or password for this demo account."));
    if (ADMIN_PAGE && user.role !== "admin") return Promise.reject(new Error("This account is not an admin. Vendors log in on the vendor dashboard."));
    if (!ADMIN_PAGE && user.role === "admin") return Promise.reject(new Error("Admin accounts sign in at /admin, not the vendor dashboard."));
    state.session = { token: "demo", email: user.email, role: user.role, vendorId: user.vendorId };
    persistSession();
    return Promise.resolve();
  }
  function doAdminSignup(form) {
    if (state.mode === "live") {
      return api("/api/auth", { method: "POST", body: JSON.stringify({ action: "admin-signup", email: form.email, password: form.password, captchaToken: form.captchaToken || "" }) })
        .then(function (body) {
          if (body.token) { state.session = sessionFromBody(body); persistSession(); return loadLive(); }
          notice("success", body.message || "Admin account created. Check your email to confirm, then sign in here.");
          render();
        });
    }
    // Demo admin is locked to the seeded demo admin email only.
    if (form.email.toLowerCase() !== "admin@surprise.test") {
      return Promise.reject(new Error("Admin sign up is locked. This email is not approved for admin access."));
    }
    return doLogin(form.email, form.password);
  }
  function doSignup(form) {
    if (state.mode === "live") {
      return api("/api/auth", { method: "POST", body: JSON.stringify(Object.assign({ action: "signup" }, form)) })
        .then(function (body) {
          if (body.token) { state.session = sessionFromBody(body); persistSession(); return loadLive(); }
          notice("success", body.message || "Account created. Check your email to confirm, then log in. Your shop stays pending until an admin approves it.");
          render();
        });
    }
    var email = form.email.toLowerCase();
    if (email === "admin@surprise.test") return Promise.reject(new Error("Admin accounts are created and used at /admin, not the vendor dashboard."));
    if (!form.businessName || !form.location || String(form.whatsapp || "").replace(/\D/g, "").length < 10) {
      return Promise.reject(new Error("Business name, city / state and a valid WhatsApp number are required."));
    }
    if (state.db.users.some(function (u) { return u.email === email; })) return Promise.reject(new Error("That email already has a demo account. Log in instead."));
    // Demo claim: same rule as live. An unowned shop whose owner email an
    // admin pre-set to this email links instead of creating a duplicate.
    var claim = state.db.vendors.filter(function (v) {
      return !v.ownerId && String(v.ownerEmail || "").toLowerCase() === email;
    })[0];
    if (claim) {
      claim.ownerId = email;
      if (form.location && !claim.location) claim.location = form.location;
      if (form.whatsapp && (!claim.whatsapp || claim.whatsapp === "2349159464796")) claim.whatsapp = form.whatsapp;
      state.db.users.push({ email: email, passwordHash: demoHash(form.password), role: "vendor", vendorId: claim.id });
      saveDemo();
      state.session = { token: "demo", email: email, role: "vendor", vendorId: claim.id };
      persistSession();
      notice("success", "Welcome! " + claim.name + " is now linked to your account" + (claim.status === "approved" ? " and stays approved." : "."));
      return Promise.resolve();
    }
    var vendor = {
      id: uid("vendor"), slug: slugify(form.businessName), name: form.businessName,
      location: form.location, whatsapp: form.whatsapp, deliveryAreas: form.deliveryAreas,
      tagline: form.tagline || "", cover: form.cover || "", description: form.description || "", photo: "", image: "", imageKey: "", status: "pending", ownerEmail: email
    };
    if (state.db.vendors.some(function (v) { return v.slug === vendor.slug; })) vendor.slug += "-" + Math.random().toString(36).slice(2, 5);
    state.db.vendors.push(vendor);
    state.db.users.push({ email: email, passwordHash: demoHash(form.password), role: "vendor", vendorId: vendor.id });
    saveDemo();
    state.session = { token: "demo", email: email, role: "vendor", vendorId: vendor.id };
    persistSession();
    notice("success", "Demo shop created and pending approval. Log in as the demo admin to approve it, then come back as this vendor.");
    return Promise.resolve();
  }
  function logout() {
    var oldToken = state.session && state.session.token;
    rememberEmail();
    state.session = null; state.tab = "overview"; state.modal = null;
    state.cardStats = null; state.cardStatsState = "idle"; state.cardStatsError = "";
    persistSession(); render();
    if (oldToken && oldToken !== "demo" && state.mode === "live") {
      fetch("/api/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json", Accept: "application/json",
          Authorization: "Bearer " + oldToken
        },
        body: JSON.stringify({ action: "logout" })
      }).catch(function () { /* local logout already done */ });
    }
  }

  // ---------- Rendering: auth ----------
  function renderAuth() {
    var demoNote = state.mode === "demo"
      ? '<div class="notice"><strong>Demo mode</strong> · saves in this browser only.' +
        (ADMIN_PAGE ? ' Login: <strong>admin@surprise.test</strong> / <strong>surprise-admin</strong>' : "") + "</div>"
      : "";
    if (ADMIN_PAGE) {
      root.innerHTML = noticeHtml() + demoNote +
        '<div class="notice error no-toast"><strong>Admin only.</strong> Vendors use the <a href="/dashboard.html">vendor dashboard</a>.</div>' +
        '<div class="form-row" style="align-items:start">' +
        '<form class="form-card" id="login-form"><h2>Admin sign in</h2>' +
        '<div class="field"><label for="login-email">Admin email</label><input id="login-email" type="email" required autocomplete="email"></div>' +
        '<div class="field"><label for="login-password">Password</label><input id="login-password" type="password" required autocomplete="current-password"></div>' +
        '<button class="btn btn-rose btn-block" type="submit">Sign in as admin</button></form>' +
        '<p class="dashboard-foot-actions"><button class="btn btn-ghost btn-small" type="button" id="forgot-toggle">Forgot password?</button></p>' +
        '<form class="form-card" id="forgot-form" hidden><h2>Reset your password</h2>' +
        '<p class="muted">Enter your account email and we will send you a link to choose a new password.</p>' +
        '<div class="field"><label for="forgot-email">Email</label><input id="forgot-email" type="email" required autocomplete="email"></div>' +
        '<button class="btn btn-rose btn-block" type="submit">Send reset link</button></form>' +
        
        '<form class="form-card" id="admin-signup-form"><h2>Admin sign up</h2>' +
        '<p class="muted">Approved admin emails only.</p>' +
        '<div class="field"><label for="asu-email">Approved admin email</label><input id="asu-email" type="email" required autocomplete="email"></div>' +
        '<div class="field"><label for="asu-password">Password (8+ characters)</label><input id="asu-password" type="password" required minlength="8" autocomplete="new-password"></div>' +
        '<button class="btn btn-rose btn-block" type="submit">Create admin account</button></form></div>';
    } else {
      root.innerHTML = noticeHtml() + demoNote +
        '<div class="form-row" style="align-items:start">' +
        '<form class="form-card" id="login-form"><h2>Vendor log in</h2>' +
        '<div class="field"><label for="login-email">Email</label><input id="login-email" type="email" required autocomplete="email"></div>' +
        '<div class="field"><label for="login-password">Password</label><input id="login-password" type="password" required autocomplete="current-password"></div>' +
        '<button class="btn btn-rose btn-block" type="submit">Log in</button></form>' +
        '<p class="dashboard-foot-actions"><button class="btn btn-ghost btn-small" type="button" id="forgot-toggle">Forgot password?</button></p>' +
        '<form class="form-card" id="forgot-form" hidden><h2>Reset your password</h2>' +
        '<p class="muted">Enter your account email and we will send you a link to choose a new password.</p>' +
        '<div class="field"><label for="forgot-email">Email</label><input id="forgot-email" type="email" required autocomplete="email"></div>' +
        '<button class="btn btn-rose btn-block" type="submit">Send reset link</button></form>' +
        
        '<form class="form-card" id="signup-form"><h2>Vendor sign up</h2>' +
        '<p class="muted">Shop goes live after admin approval. Claiming a shop? Use the exact email the admin set for you.</p>' +
        '<div class="field"><label for="su-business">Business name</label><input id="su-business" required maxlength="80"></div>' +
        '<div class="form-row"><div class="field"><label for="su-location">City / State</label><input id="su-location" required maxlength="80" placeholder="e.g. Ado, Nasarawa State"></div>' +
        '<div class="field"><label for="su-whatsapp">WhatsApp number</label><input id="su-whatsapp" required maxlength="20" placeholder="0803 000 0000"></div></div>' +
        '<div class="field"><label for="su-delivery">Areas you deliver to</label><input id="su-delivery" maxlength="120" placeholder="e.g. Ado, Mararaba, Masaka, or nationwide shipping"></div>' +
        '<div class="field"><label for="su-tagline">Profile tagline</label><input id="su-tagline" maxlength="90" placeholder="e.g. Cakes and gift boxes for birthdays"></div>' +
        '<div class="field"><label for="su-desc">About your shop (profile bio)</label><textarea id="su-desc" rows="2" maxlength="300"></textarea></div>' +
        '<div class="field"><label for="su-email">Email</label><input id="su-email" type="email" required autocomplete="email"></div>' +
        '<div class="field"><label for="su-password">Password (8+ characters)</label><input id="su-password" type="password" required minlength="8" autocomplete="new-password"></div>' +
        '<button class="btn btn-rose btn-block" type="submit">Create vendor account</button></form></div>' +
        (state.mode === "demo" ? '<p class="dashboard-foot-actions"><button class="btn btn-ghost btn-small" id="reset-demo" type="button">Reset demo data</button></p>' : "");
    }

    try {
      var lastEmail = localStorage.getItem("surprise_dash_last_email") || "";
      var loginEmail = document.getElementById("login-email");
      if (lastEmail && loginEmail && !loginEmail.value) loginEmail.value = lastEmail;
    } catch (e) {}
    var loginForm = document.getElementById("login-form");
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("login-email").value.trim();
      var password = document.getElementById("login-password").value;
      window.SurpriseCaptcha.tokenFor(loginForm)
        .then(function (token) { return doLogin(email, password, token); })
        .then(function () { state.notice = null; render(); })
        .catch(function (err) { window.SurpriseCaptcha.reset(loginForm); notice("error", err.message); render(); });
    });
    var forgotToggle = document.getElementById("forgot-toggle");
    var forgotForm = document.getElementById("forgot-form");
    if (forgotToggle && forgotForm) {
      forgotToggle.addEventListener("click", function () {
        forgotForm.hidden = !forgotForm.hidden;
        if (!forgotForm.hidden) {
          var fe = document.getElementById("forgot-email");
          var le = document.getElementById("login-email");
          if (fe && le && le.value) fe.value = le.value;
          if (fe) fe.focus();
        }
      });
      forgotForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var email = document.getElementById("forgot-email").value.trim();
        if (state.mode !== "live") {
          notice("success", "Demo mode has no email. Demo admin login is admin@surprise.test / surprise-admin.");
          render(); return;
        }
        window.SurpriseCaptcha.tokenFor(forgotForm)
          .then(function (token) {
            return api("/api/auth", { method: "POST", body: JSON.stringify({ action: "request-reset", email: email, captchaToken: token }) });
          })
          .then(function (body) {
            notice("success", body.message || "If an account exists for that email, a password reset link is on its way. Check your inbox and spam folder.");
            render();
          })
          .catch(function (err) { window.SurpriseCaptcha.reset(forgotForm); notice("error", err.message); render(); });
      });
    }
    var adminSignup = document.getElementById("admin-signup-form");
    if (adminSignup) adminSignup.addEventListener("submit", function (e) {
      e.preventDefault();
      var form = {
        email: document.getElementById("asu-email").value.trim(),
        password: document.getElementById("asu-password").value
      };
      window.SurpriseCaptcha.tokenFor(adminSignup)
        .then(function (token) { form.captchaToken = token; return doAdminSignup(form); })
        .then(function () { render(); })
        .catch(function (err) { window.SurpriseCaptcha.reset(adminSignup); notice("error", err.message); render(); });
    });
    var signup = document.getElementById("signup-form");
    if (signup) signup.addEventListener("submit", function (e) {
      e.preventDefault();
      var form = {
        businessName: document.getElementById("su-business").value.trim(),
        location: document.getElementById("su-location").value.trim(),
        whatsapp: document.getElementById("su-whatsapp").value.trim(),
        deliveryAreas: document.getElementById("su-delivery").value.trim(),
        tagline: document.getElementById("su-tagline").value.trim(),
        description: document.getElementById("su-desc").value.trim(),
        email: document.getElementById("su-email").value.trim(),
        password: document.getElementById("su-password").value
      };
      window.SurpriseCaptcha.tokenFor(signup)
        .then(function (token) { form.captchaToken = token; return doSignup(form); })
        .then(function () { render(); })
        .catch(function (err) { window.SurpriseCaptcha.reset(signup); notice("error", err.message); render(); });
    });
    // Turnstile widgets (only render when TURNSTILE_SITE_KEY is set).
    ["login-form", "forgot-form", "admin-signup-form", "signup-form"].forEach(function (id) {
      var f = document.getElementById(id);
      if (f && window.SurpriseCaptcha) window.SurpriseCaptcha.attach(f);
    });
    var reset = document.getElementById("reset-demo");
    if (reset) reset.addEventListener("click", function () {
      localStorage.removeItem(S.DEMO_KEY); loadDemo(); notice("success", "Demo data reset to the Licia Stores catalogue."); render();
    });
  }

  // ---------- Rendering: dashboard ----------
  // Data-first layout: stat cards, short labels, card rows. No long
  // writeups. Tables become stacked cards so nothing scrolls sideways
  // on a phone.
  var STATUS_ICON = { approved: "check", pending: "clock", suspended: "pause", rejected: "x" };
  function badge(status) {
    var label = status ? status.charAt(0).toUpperCase() + status.slice(1) : "";
    return '<span class="badge ' + esc(status) + '"><span class="status-icon" aria-hidden="true">' +
      window.SurpriseIcons.icon(STATUS_ICON[status] || "clock") + "</span>" + esc(label) + "</span>";
  }
  function vendorOptions(selected) {
    return visibleVendors().map(function (v) {
      return '<option value="' + esc(v.id) + '"' + (String(v.id) === String(selected) ? " selected" : "") + ">" + esc(v.name) + "</option>";
    }).join("");
  }
  function vendorCounts(vendorId) {
    return {
      products: state.db.products.filter(function (p) { return String(p.vendorId) === String(vendorId); }).length,
      combos: state.db.combos.filter(function (c) { return String(c.vendorId) === String(vendorId); }).length
    };
  }
  function ownerState(v) {
    if (v.ownerClaimed || v.ownerId) return { label: "Owner claimed", cls: "approved" };
    if (v.ownerEmail) return { label: "Invite set", cls: "pending" };
    return { label: "Unclaimed", cls: "" };
  }
  function priceHtml(label) {
    return label && label.charAt(0) === "₦"
      ? '<span class="dash-price">' + esc(label) + "</span>"
      : '<span class="badge">No price</span>';
  }
  function statCard(value, label, tab, extraCls) {
    var inner = '<span class="value">' + esc(value) + '</span><span class="stat-label">' + esc(label) + "</span>";
    return tab
      ? '<button type="button" class="stat stat-btn ' + (extraCls || "") + '" data-goto="' + tab + '">' + inner + "</button>"
      : '<div class="stat ' + (extraCls || "") + '">' + inner + "</div>";
  }
  function emptyState(text, act, actLabel) {
    return '<div class="empty dash-empty"><p>' + esc(text) + "</p>" +
      (act ? '<button class="btn btn-rose btn-small" type="button" data-act="' + act + '">' + esc(actLabel) + "</button>" : "") + "</div>";
  }
  function goTab(tab) {
    state.tab = tab; state.modal = null; state.notice = null; render();
    if (tab === "cards") loadCardStats();
  }

  function overviewHtml(vendor, pending) {
    var html = "";
    if (isAdmin()) {
      var cs = state.cardStats;
      html += '<div class="stat-grid" aria-label="Platform numbers">' +
        statCard(state.db.vendors.length, "Vendors", "vendors") +
        statCard(pending, "Pending approval", "vendors", pending ? "stat-alert" : "") +
        statCard(state.db.products.length, "Products", "products") +
        statCard(state.db.combos.length, "Combos", "combos") +
        statCard(cs ? cs.totalCards : "—", "Cards sent", "cards") +
        statCard(cs ? cs.totalViews : "—", "Card views", "cards") +
        statCard(cs ? cs.uniqueSenders : "—", "Card senders", "cards") +
        "</div>";
      html += '<div class="dash-actions" aria-label="Quick actions">' +
        (pending
          ? '<button class="btn btn-rose" type="button" data-review-pending>Review ' + pending + " pending</button>"
          : '<button class="btn btn-ghost" type="button" data-goto="vendors">Vendors</button>') +
        '<button class="btn btn-ghost" type="button" data-act="add-product">+ Product</button>' +
        '<button class="btn btn-ghost" type="button" data-act="add-combo">+ Combo</button>' +
        '<button class="btn btn-ghost" type="button" data-goto="cards">Card usage</button></div>';
      var waiting = state.db.vendors.filter(function (v) { return v.status === "pending"; }).slice(0, 3);
      if (waiting.length) {
        html += '<h2 class="dash-h">Needs approval</h2><div class="dash-list">' +
          waiting.map(vendorRow).join("") + "</div>";
      } else {
        html += '<p class="dash-allclear">' + window.SurpriseIcons.icon("check-circle") + 'No vendors waiting for approval.</p>';
      }
      return html;
    }
    var mine = visibleProducts();
    var priced = mine.filter(function (p) { return p.price != null && Number(p.price) > 0; }).length;
    html += '<div class="stat-grid" aria-label="Shop numbers">' +
      statCard(mine.length, "Products", "products") +
      statCard(visibleCombos().length, "Combos", "combos") +
      statCard(priced + " / " + mine.length, "Priced", "products") +
      '<div class="stat"><span class="value stat-badge">' + (vendor ? badge(vendor.status) : "—") +
      '</span><span class="stat-label">Shop status</span></div></div>';
    html += '<div class="dash-actions" aria-label="Quick actions">' +
      (vendor ? '<button class="btn btn-rose" type="button" data-act="edit-vendor" data-id="' + esc(vendor.id) + '">Edit shop</button>' : "") +
      '<button class="btn btn-ghost" type="button" data-act="add-product">+ Product</button>' +
      '<button class="btn btn-ghost" type="button" data-act="add-combo">+ Combo</button>' +
      (vendor ? '<a class="btn btn-ghost" href="/vendors/' + encodeURIComponent(vendor.slug) + '">View shop</a>' : "") +
      "</div>";
    if (vendor && vendor.status !== "approved") {
      html += '<div class="notice">' + (vendor.status === "pending"
        ? "Pending admin approval. You can add products and combos now."
        : "Shop is " + esc(vendor.status) + ". Contact the Surprise!! admin.") + "</div>";
    }
    return html;
  }

  function renderDashboard() {
    var vendor = myVendor();
    var pending = state.db.vendors.filter(function (v) { return v.status === "pending"; }).length;
    var tabs = [["overview", "Overview", ""], ["vendors", isAdmin() ? "Vendors" : "My shop", isAdmin() ? state.db.vendors.length : ""],
      ["products", "Products", visibleProducts().length], ["combos", "Combos", visibleCombos().length]];
    if (isAdmin()) tabs.push(["cards", "Cards", state.cardStats ? state.cardStats.totalCards : ""]);
    var html = noticeHtml();
    if (state.mode === "demo") html += '<div class="notice"><strong>Demo mode</strong> · this browser only.</div>';
    html += '<div class="dash-topbar">' +
      '<span class="badge ' + (isAdmin() ? "approved" : "pending") + '">' + (isAdmin() ? "Admin" : "Vendor") + "</span>" +
      '<span class="dash-who"><strong>' + esc(vendor ? vendor.name : state.session.email) + "</strong>" +
      (vendor ? '<span class="muted">' + esc(state.session.email) + "</span>" : "") + "</span>" +
      '<button class="btn btn-ghost btn-small" id="logout-btn" type="button">Log out</button></div>';

    html += '<div class="dash-tabs" role="tablist" aria-label="Dashboard sections">' + tabs.map(function (t) {
      var active = state.tab === t[0];
      return '<button type="button" role="tab" id="tab-' + t[0] + '" aria-selected="' + active + '"' +
        ' aria-controls="panel-' + t[0] + '" class="dash-tab' + (active ? " active" : "") + '" data-tab="' + t[0] + '">' +
        esc(t[1]) +
        (t[2] !== "" ? ' <span class="tab-count">' + esc(t[2]) + "</span>" : "") +
        (t[0] === "vendors" && isAdmin() && pending ? ' <span class="tab-alert" aria-label="' + pending + ' pending">' + pending + "</span>" : "") +
        "</button>";
    }).join("") + "</div>";

    html += '<section role="tabpanel" id="panel-' + state.tab + '" aria-labelledby="tab-' + state.tab + '">';
    if (state.tab === "overview") html += overviewHtml(vendor, pending);
    if (state.tab === "vendors") html += vendorsTab();
    if (state.tab === "products") html += productsTab();
    if (state.tab === "combos") html += combosTab();
    if (state.tab === "cards" && isAdmin()) html += cardsTab();
    html += "</section>";

    root.innerHTML = html + modalHtml();
    document.body.classList.toggle("modal-open", !!state.modal);
    document.getElementById("logout-btn").addEventListener("click", logout);
    Array.prototype.forEach.call(root.querySelectorAll("[data-tab]"), function (btn) {
      btn.addEventListener("click", function () { goTab(btn.getAttribute("data-tab")); });
    });
    Array.prototype.forEach.call(root.querySelectorAll("[data-goto]"), function (btn) {
      btn.addEventListener("click", function () { goTab(btn.getAttribute("data-goto")); });
    });
    var review = root.querySelector("[data-review-pending]");
    if (review) review.addEventListener("click", function () {
      state.filters.vendorStatus = "pending";
      goTab("vendors");
    });
    bindFilters();
    bindTab();
    bindModal();
    if (state.keepFocus) {
      var el = document.getElementById(state.keepFocus.id);
      if (el) {
        el.focus();
        try { el.setSelectionRange(state.keepFocus.start, state.keepFocus.start); } catch (e) {}
      }
      state.keepFocus = null;
    }
    // Admin overview shows card numbers too, so fetch stats once.
    if (isAdmin() && state.cardStatsState === "idle") loadCardStats();
  }

  function bindFilters() {
    Array.prototype.forEach.call(root.querySelectorAll("[data-filter-status]"), function (btn) {
      btn.addEventListener("click", function () {
        state.filters.vendorStatus = btn.getAttribute("data-filter-status");
        render();
      });
    });
    [["product-search", "productQ"], ["combo-search", "comboQ"]].forEach(function (pair) {
      var input = document.getElementById(pair[0]);
      if (!input) return;
      input.addEventListener("input", function () {
        state.filters[pair[1]] = input.value;
        state.keepFocus = { id: pair[0], start: input.selectionStart };
        render();
      });
    });
    var vendorFilter = document.getElementById("product-vendor-filter");
    if (vendorFilter) vendorFilter.addEventListener("change", function () {
      state.filters.productVendor = vendorFilter.value;
      render();
    });
  }

  function loadCardStats() {
    if (state.cardStatsState === "loading") return;
    if (state.mode !== "live") {
      // Clearly labelled sample so the layout can be checked in demo.
      state.cardStatsState = "done";
      state.cardStats = {
        demoSample: true, totalCards: 128, totalViews: 342, uniqueSenders: 57,
        recent: [
          { slug: "demoCard01", group: "friends", headline: "Happy New Year, my person", recipientName: "Chiamaka", senderName: "Adaeze", senderEmail: "adaeze@example.com", isCustom: true, views: 6, openedAt: new Date().toISOString(), reaction: "love", reactionReply: "This made my day", reactionName: "Chiamaka", reactedAt: new Date().toISOString(), replies: [{id:"demo-r1",reaction:"love",reply:"This made my day",name:"Chiamaka",reactedAt:new Date().toISOString()}], createdAt: new Date().toISOString() },
          { slug: "demoCard02", group: "family", headline: "Happy New Year to the heart of home", recipientName: "Mama", senderName: "Tunde", senderEmail: "tunde@example.com", isCustom: false, views: 3, createdAt: new Date().toISOString() },
          { slug: "demoCard03", group: "lovers", headline: "All I want this New Year is you", recipientName: "Emeka", senderName: "Blessing", senderEmail: "blessing@example.com", isCustom: false, views: 9, createdAt: new Date().toISOString() }
        ]
      };
      render();
      return;
    }
    state.cardStatsState = "loading";
    api("/api/cards?action=stats").then(function (body) {
      state.cardStats = body; state.cardStatsError = ""; state.cardStatsState = "done"; render();
    }).catch(function (err) {
      state.cardStats = null; state.cardStatsState = "error";
      state.cardStatsError = /being set up/i.test(err.message)
        ? "Run supabase-shared-cards.sql in Supabase, then refresh."
        : err.message;
      render();
    });
  }
  function fmtDate(value) {
    if (!value) return "";
    var d = new Date(value);
    if (isNaN(d)) return "";
    return d.toLocaleDateString("en-NG", { day: "numeric", month: "short" }) + ", " +
      d.toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit" });
  }
  function groupLabel(group) {
    return {"friends": "Friends", "bestie": "Bestie", "lovers": "Lovers", "tech-bro": "Tech Bro", "family": "Family", "parents": "Parents", "siblings": "Siblings", "uncles": "Uncles", "aunties": "Aunties", "relatives": "Relatives", "grandparents": "Grandparents", "cousins": "Cousins", "mentor-boss": "Mentor/Boss", "pastor": "Pastor", "colleagues": "Colleagues", "neighbours": "Neighbours", "tech-group": "WhatsApp · Tech Group", "school-class-group": "WhatsApp · School Class Group", "family-group": "WhatsApp · Family Group", "church-group": "WhatsApp · Church Group", "office-team": "WhatsApp · Office Team", "study-group": "WhatsApp · Study Group", "alumni-group": "WhatsApp · Alumni Group", "community-group": "WhatsApp · Community Group", "sports-group": "WhatsApp · Football / Sports Group", "business-group": "WhatsApp · Business Group", "others": "Others"} [group] || group || "";
  }
  function cardsTab() {
    var s = state.cardStats;
    var html = tabHead("Card usage", "", "") +
      '<p class="dash-sub">Free cards from <a href="/cards">/cards</a> · <a href="/send-card">/send-card</a>' +
      (s && s.demoSample ? ' <span class="badge pending">Demo sample</span>' : "") + "</p>";
    if (state.cardStatsError) return html + '<div class="notice error">' + esc(state.cardStatsError) + "</div>";
    if (!s) return html + '<p class="muted" role="status">Loading…</p>';
    html += '<div class="stat-grid">' +
      statCard(s.totalCards, "Cards sent", "") +
      statCard(s.totalViews, "Card views", "") +
      statCard(s.uniqueSenders, "Senders", "") + "</div>";
    var occasionLabels = {"new-year":"New Year","boxing-day":"Boxing Day","christmas":"Christmas","birthday":"Birthday","anniversary":"Anniversary","congratulations":"Congratulations","thank-you":"Thank You","just-because":"Just Because"};
    var allReplies = [];
    (s.recent || []).forEach(function (r) {
      var list = Array.isArray(r.replies) && r.replies.length ? r.replies : (r.reaction ? [{reaction:r.reaction,reply:r.reactionReply,name:r.reactionName,reactedAt:r.reactedAt}] : []);
      list.forEach(function (x) { allReplies.push({ card:r, reply:x }); });
    });
    allReplies.sort(function (a,b) { return String(b.reply.reactedAt || "").localeCompare(String(a.reply.reactedAt || "")); });
    html += '<h2 class="dash-h">' + window.SurpriseIcons.icon("inbox") + 'Replies inbox · ' + allReplies.length + '</h2>';
    if (!allReplies.length) html += emptyState("No replies yet.", "", "");
    else html += '<div class="dash-list">' + allReplies.map(function (e) {
      var r = e.card, x = e.reply;
      return '<article class="dash-row"><span class="dash-avatar" aria-hidden="true">' + window.SurpriseIcons.reactionIcon(x.reaction) + '</span>' +
        '<div class="dash-row-main"><strong>' + esc(x.name || r.recipientName || "Recipient") + ' ' + window.SurpriseIcons.icon("arrow-right") + ' ' + esc(r.senderName || "Sender") + '</strong>' +
        '<span class="dash-meta">' + esc(occasionLabels[r.occasion] || r.occasion || "") + ' · ' + esc(groupLabel(r.group)) + ' · For ' + esc(r.recipientName || "") + ' · ' + esc(fmtDate(x.reactedAt)) + '</span>' +
        (x.reply ? '<span class="dash-meta">“' + esc(x.reply) + '”</span>' : '<span class="dash-meta">Reacted</span>') +
        '</div><div class="dash-row-side"><a class="dash-link" href="/c/' + esc(r.slug) + '" target="_blank" rel="noopener">Open card</a></div></article>';
    }).join("") + "</div>";
    html += '<h2 class="dash-h">Recent senders</h2>';
    if (!(s.recent || []).length) return html + emptyState("No cards sent yet.", "", "");
    html += '<div class="dash-list">' + s.recent.map(function (r) {
      return '<article class="dash-row">' +
        '<span class="dash-avatar" aria-hidden="true">' + esc(S.initials(r.senderName || r.senderEmail || "?")) + "</span>" +
        '<div class="dash-row-main"><strong>' + esc(r.headline || r.senderName || "Sender") + "</strong>" +
        '<span class="dash-meta">From ' + esc(r.senderName || "Sender") + (r.recipientName ? " for " + esc(r.recipientName) : "") + "</span>" +
        '<span class="dash-meta">' + esc(r.senderEmail || "") + "</span>" +
        '<span class="dash-chips"><span class="badge">' + esc(occasionLabels[r.occasion] || r.occasion || "Card") + "</span>" + '<span class="badge">' + esc(groupLabel(r.group)) + "</span>" +
        '<span class="badge">' + (r.isCustom ? "Custom" : "Shuffled") + "</span>" +
        '<span class="dash-meta">' + esc(fmtDate(r.createdAt)) + "</span>" +
        '<span class="badge">' + (r.openedAt ? "Opened " + esc(fmtDate(r.openedAt)) : "Not opened") + "</span>" +
        ((r.replies || []).length ? '<span class="badge">' + window.SurpriseIcons.icon("inbox") + r.replies.length + ' replies</span>' : (r.reaction ? '<span class="badge">' + window.SurpriseIcons.reactionIcon(r.reaction) + '</span>' : "")) +
        "</span>" +
        (r.reactionReply ? '<span class="dash-meta">“' + esc(r.reactionReply) + '”</span>' : "") +
        "</div>" +
        '<div class="dash-row-side"><span class="dash-big-num">' + esc(r.views) + '</span><span class="stat-label">views</span>' +
        '<a class="dash-link" href="/c/' + esc(r.slug) + '" target="_blank" rel="noopener">Open card</a>' +
        '<button class="btn btn-danger btn-small" type="button" data-act="delete-card" data-id="' + esc(r.slug) + '">Delete</button></div></article>';
    }).join("") + "</div>";
    return html;
  }
  function tabHead(title, addAct, addLabel) {
    return '<div class="dash-tab-head"><h2>' + esc(title) + "</h2>" +
      (addAct ? '<button class="btn btn-rose" type="button" data-act="' + addAct + '">' + esc(addLabel) + "</button>" : "") + "</div>";
  }
  function vendorRow(v) {
    var counts = vendorCounts(v.id);
    var owner = ownerState(v);
    var actions = "";
    if (isAdmin()) {
      if (v.status !== "approved") actions += '<button class="btn btn-rose btn-small" data-act="approve" data-id="' + esc(v.id) + '">' + window.SurpriseIcons.icon("check") + 'Approve</button>';
      if (v.status === "pending") actions += '<button class="btn btn-ghost btn-small" data-act="reject" data-id="' + esc(v.id) + '">Reject</button>';
      if (v.status === "approved") actions += '<button class="btn btn-ghost btn-small" data-act="suspend" data-id="' + esc(v.id) + '">Suspend</button>';
    }
    actions += '<button class="btn btn-ghost btn-small" data-act="edit-vendor" data-id="' + esc(v.id) + '">' + (isAdmin() ? "Edit" : "Edit shop") + "</button>";
    return '<article class="dash-row">' +
      '<span class="dash-avatar" aria-hidden="true">' + esc(S.initials(v.name)) + "</span>" +
      '<div class="dash-row-main"><span class="dash-row-title"><strong>' + esc(v.name) + "</strong> " + badge(v.status) + "</span>" +
      '<span class="dash-meta">' + esc([v.location, v.whatsapp].filter(Boolean).join(" · ") || "No location yet") + "</span>" +
      '<span class="dash-chips"><span class="badge">' + counts.products + " products</span>" +
      '<span class="badge">' + counts.combos + " combos</span>" +
      (isAdmin() ? '<span class="badge ' + owner.cls + '">' + owner.label + "</span>" : "") +
      '<a class="dash-link" href="/vendors/' + encodeURIComponent(v.slug) + '">View shop</a></span>' +
      (isAdmin() && v.ownerEmail ? '<span class="dash-meta">Owner: ' + esc(v.ownerEmail) + "</span>" : "") +
      '</div><div class="row-actions dash-row-actions">' + actions + "</div></article>";
  }
  function vendorsTab() {
    var list = visibleVendors();
    var html = tabHead(isAdmin() ? "Vendors" : "My shop", isAdmin() ? "add-vendor" : "", "+ Add vendor");
    if (isAdmin()) {
      var counts = { all: list.length };
      ["pending", "approved", "suspended", "rejected"].forEach(function (st) {
        counts[st] = list.filter(function (v) { return v.status === st; }).length;
      });
      html += '<div class="dash-tools" role="group" aria-label="Filter vendors by status">' +
        [["all", "All"], ["pending", "Pending"], ["approved", "Approved"], ["suspended", "Suspended"], ["rejected", "Rejected"]]
          .filter(function (f) { return f[0] === "all" || counts[f[0]] > 0; })
          .map(function (f) {
            var active = state.filters.vendorStatus === f[0];
            return '<button type="button" class="chip' + (active ? " active" : "") + '" aria-pressed="' + active +
              '" data-filter-status="' + f[0] + '">' + f[1] + " " + counts[f[0]] + "</button>";
          }).join("") + "</div>";
      if (state.filters.vendorStatus !== "all") {
        list = list.filter(function (v) { return v.status === state.filters.vendorStatus; });
      }
    }
    if (!list.length) return html + emptyState(isAdmin() ? "No vendors here." : "No shop yet.", isAdmin() ? "add-vendor" : "", "+ Add vendor");
    return html + '<div class="dash-list">' + list.map(vendorRow).join("") + "</div>";
  }

  function productsTab() {
    var list = visibleProducts();
    var q = state.filters.productQ.trim().toLowerCase();
    if (isAdmin() && state.filters.productVendor !== "all") {
      list = list.filter(function (p) { return String(p.vendorId) === String(state.filters.productVendor); });
    }
    if (q) {
      list = list.filter(function (p) {
        var vendor = S.vendorById(state.db, p.vendorId);
        return (p.name + " " + (p.category || "") + " " + (vendor ? vendor.name : "")).toLowerCase().indexOf(q) !== -1;
      });
    }
    var html = tabHead("Products", "add-product", "+ Add product") +
      '<div class="dash-tools"><label class="dash-search"><span class="sr-only">Search products</span>' +
      '<input id="product-search" type="search" placeholder="Search products…" value="' + esc(state.filters.productQ) + '" autocomplete="off"></label>' +
      (isAdmin() ? '<label class="dash-select"><span class="sr-only">Filter by vendor</span><select id="product-vendor-filter">' +
        '<option value="all">All vendors</option>' + vendorOptions(state.filters.productVendor) + "</select></label>" : "") +
      '<span class="dash-count" role="status">' + list.length + " shown</span></div>";
    if (!list.length) return html + emptyState(q ? "No products match your search." : "No products yet.", "add-product", "+ Add product");
    return html + '<div class="dash-list">' + list.map(function (p) {
      var vendor = S.vendorById(state.db, p.vendorId);
      var src = S.imgSrc(p);
      return '<article class="dash-row">' +
        '<button type="button" class="dash-row-view" data-act="view-product" data-id="' + esc(p.id) + '" aria-label="View ' + esc(p.name) + '">' +
        (src ? '<img class="thumb dash-thumb" src="' + esc(src) + '" alt="" loading="lazy">'
             : '<span class="dash-avatar" aria-hidden="true">' + esc(S.initials(p.name)) + "</span>") +
        '<span class="dash-row-main"><strong>' + esc(p.name) + "</strong>" +
        '<span class="dash-meta">' + esc([p.category, isAdmin() && vendor ? vendor.name : ""].filter(Boolean).join(" · ")) + "</span></span></button>" +
        '<div class="dash-row-side">' + priceHtml(S.priceLabel(p)) +
        '<span class="dash-row-btns"><button class="btn btn-ghost btn-small" data-act="view-product" data-id="' + esc(p.id) + '" aria-label="View ' + esc(p.name) + '">View</button>' +
        '<button class="btn btn-ghost btn-small" data-act="edit-product" data-id="' + esc(p.id) + '" aria-label="Edit ' + esc(p.name) + '">Edit</button></span></div></article>';
    }).join("") + "</div>";
  }

  function combosTab() {
    var list = visibleCombos();
    var q = state.filters.comboQ.trim().toLowerCase();
    if (q) {
      list = list.filter(function (c) {
        var vendor = S.vendorById(state.db, c.vendorId);
        return (c.name + " " + (vendor ? vendor.name : "")).toLowerCase().indexOf(q) !== -1;
      });
    }
    var html = tabHead("Combos", "add-combo", "+ Add combo") +
      '<div class="dash-tools"><label class="dash-search"><span class="sr-only">Search combos</span>' +
      '<input id="combo-search" type="search" placeholder="Search combos…" value="' + esc(state.filters.comboQ) + '" autocomplete="off"></label>' +
      '<span class="dash-count" role="status">' + list.length + " shown</span></div>";
    if (!list.length) return html + emptyState(q ? "No combos match your search." : "No combos yet.", "add-combo", "+ Add combo");
    return html + '<div class="dash-list">' + list.map(function (c) {
      var vendor = S.vendorById(state.db, c.vendorId);
      var names = (c.items || []).map(function (id) { var p = S.productById(state.db, id); return p ? p.name : null; }).filter(Boolean);
      var src = S.imgSrc(c);
      return '<article class="dash-row">' +
        '<button type="button" class="dash-row-view" data-act="view-combo" data-id="' + esc(c.id) + '" aria-label="View ' + esc(c.name) + '">' +
        (src ? '<img class="thumb dash-thumb" src="' + esc(src) + '" alt="" loading="lazy">'
             : '<span class="dash-avatar" aria-hidden="true">' + esc(S.initials(c.name)) + "</span>") +
        '<span class="dash-row-main"><strong>' + esc(c.name) + "</strong>" +
        '<span class="dash-meta">' + esc([isAdmin() && vendor ? vendor.name : "", names.length + " items"].filter(Boolean).join(" · ")) + "</span>" +
        '<span class="dash-meta dash-items">' + esc(names.join(" + ")) + "</span></span></button>" +
        '<div class="dash-row-side">' + priceHtml(S.comboPriceLabel(state.db, c)) +
        '<span class="dash-row-btns"><button class="btn btn-ghost btn-small" data-act="view-combo" data-id="' + esc(c.id) + '" aria-label="View ' + esc(c.name) + '">View</button>' +
        '<button class="btn btn-ghost btn-small" data-act="edit-combo" data-id="' + esc(c.id) + '" aria-label="Edit ' + esc(c.name) + '">Edit</button></span></div></article>';
    }).join("") + "</div>";
  }

  // ---------- One shared edit modal (never nested) ----------
  // Add/Edit for products, combos and vendors all reuse this single
  // modal shell. Delete is a two-step state inside the same modal,
  // never a second dialog, confirm() or alert().
  var modalPhotoPromise = null;
  var PRODUCT_DRAFT_KEY = "surprise_product_draft_v1";
  function productDraftKey() {
    return PRODUCT_DRAFT_KEY + ":" + ((state.session && (state.session.vendorId || state.session.email)) || "anon");
  }
  function saveProductDraft() {
    if (!state.modal || state.modal.entity !== "product" || state.modal.id) return;
    var draft = Object.assign({}, state.modal.draft || {});
    draft.queue = state.modal.queue || [];
    draft.savedAt = Date.now();
    try {
      localStorage.setItem(productDraftKey(), JSON.stringify(draft));
      return;
    } catch (e) {}
    // Phone storage is full. The old behaviour silently kept the previous
    // draft, so reopening Add product resurrected an old product/queue.
    // Remove it, then save a slim draft without photo data.
    try {
      localStorage.removeItem(productDraftKey());
      var slim = Object.assign({}, draft, { image: "", draftPhotoDropped: true });
      slim.queue = (draft.queue || []).map(function (item) {
        return { name: item.name || "New product", image: "", error: item.error || "" };
      });
      localStorage.setItem(productDraftKey(), JSON.stringify(slim));
      recordDiagnostic("draft_save", { code: "draft_storage_full", message: "Draft saved without photos because phone storage is full." },
        { queue: slim.queue.length });
    } catch (e2) {
      try { localStorage.removeItem(productDraftKey()); } catch (e3) {}
      recordDiagnostic("draft_save", { code: "draft_storage_unavailable", message: "Draft could not be saved on this phone." }, {});
    }
  }
  function validDraftImage(image) {
    return !image || (typeof image === "string" && image.length <= 450000 &&
      /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(image));
  }
  function loadProductDraft() {
    try {
      var draft = JSON.parse(localStorage.getItem(productDraftKey()) || "null");
      if (!draft || (draft.savedAt && Date.now() - draft.savedAt > 7 * 24 * 3600 * 1000)) return null;
      return draft;
    } catch (e) { return null; }
  }
  function clearProductDraft() {
    try { localStorage.removeItem(productDraftKey()); } catch (e) {}
  }
  function cleanFileName(name) {
    var base = String(name || "New product").replace(/\.[a-z0-9]+$/i, "")
      .replace(/[_-]+/g, " ").replace(/\b(img|image|photo|pxl|dsc|whatsapp)\b/gi, " ")
      .replace(/\s+/g, " ").trim();
    if (!base || /^\d+$/.test(base)) return "New product";
    return base.charAt(0).toUpperCase() + base.slice(1, 100);
  }
  function modalList(entity) {
    if (entity === "card") return (state.cardStats && state.cardStats.recent) || [];
    return entity === "vendor" ? state.db.vendors : entity === "product" ? state.db.products : state.db.combos;
  }
  function modalExisting() {
    if (!state.modal || !state.modal.id) return null;
    return modalList(state.modal.entity).filter(function (x) {
      return String(state.modal.entity === "card" ? x.slug : x.id) === String(state.modal.id);
    })[0] || null;
  }
  function modalValues() {
    return Object.assign({}, modalExisting() || {}, (state.modal && state.modal.draft) || {});
  }
  function openModal(entity, id, triggerBtn, mode) {
    modalPhotoPromise = null;
    var savedDraft = entity === "product" && !id ? loadProductDraft() : null;
    var droppedDraftItems = 0;
    if (savedDraft) {
      if (!validDraftImage(savedDraft.image)) { savedDraft.image = ""; droppedDraftItems++; }
      savedDraft.queue = (Array.isArray(savedDraft.queue) ? savedDraft.queue : []).filter(function (item) {
        var ok = item && typeof item === "object" && validDraftImage(item.image);
        if (!ok) droppedDraftItems++;
        return ok;
      }).map(function (item) {
        return { name: String(item.name || "New product").slice(0, 100), image: item.image || "", error: String(item.error || "").slice(0, 240) };
      });
      if (droppedDraftItems) {
        recordDiagnostic("draft_restore", { code: "draft_items_dropped", message: "Invalid saved draft items were removed." },
          { dropped: droppedDraftItems });
      }
    }
    state.modal = {
      entity: entity, id: id || null, view: mode === "view" && !!id,
      confirmDelete: entity === "card",
      error: "", busy: false, photoBusy: false, progress: "",
      draft: savedDraft ? Object.assign({}, savedDraft, { queue: undefined }) : null,
      queue: savedDraft && Array.isArray(savedDraft.queue) ? savedDraft.queue : [],
      restoredDraft: !!savedDraft,
      droppedDraftItems: droppedDraftItems,
      trigger: triggerBtn ? { act: triggerBtn.getAttribute("data-act"), id: triggerBtn.getAttribute("data-id") } : null
    };
    state.modalFocus = true;
    state.notice = null;
    render();
  }
  function closeModal() {
    if (state.modal && state.modal.entity === "product" && !state.modal.id) {
      captureDraft(); saveProductDraft();
    }
    modalPhotoPromise = null;
    var trigger = state.modal && state.modal.trigger;
    state.modal = null;
    render();
    if (trigger && trigger.act) {
      var sel = '[data-act="' + trigger.act + '"]' + (trigger.id ? '[data-id="' + trigger.id + '"]' : "");
      var btn = root.querySelector(sel);
      if (btn) btn.focus();
    }
  }
  function captureDraft() {
    var form = document.getElementById("modal-form");
    if (!form || !state.modal) return;
    var fd = new FormData(form);
    var draft = Object.assign({}, state.modal.draft || {});
    ["name", "location", "whatsapp", "deliveryAreas", "tagline", "cover", "description",
     "ownerEmail", "status", "vendorId", "category", "price"].forEach(function (key) {
      var val = fd.get(key);
      if (val !== null) draft[key] = String(val);
    });
    if (state.modal.entity === "combo") draft.items = fd.getAll("items").map(String);
    if (state.modal.entity === "product" && state.modal.queue) {
      var names = fd.getAll("queueName").map(String);
      state.modal.queue.forEach(function (item, i) {
        if (names[i] != null) item.name = names[i];
      });
    }
    state.modal.draft = draft;
    saveProductDraft();
  }
  function queueHtml() {
    var queue = (state.modal && state.modal.queue) || [];
    if (!queue.length) return "";
    return '<div class="modal-queue"><p><strong>' + queue.length + " photo" + (queue.length === 1 ? "" : "s") +
      ' ready.</strong> Edit each name. Category and price below apply to all.</p>' +
      queue.map(function (item, i) {
        return '<div class="modal-queue-item">' +
          (item.image ? '<img src="' + esc(item.image) + '" alt="">' : '<span class="modal-queue-noimg">No photo</span>') +
          '<label class="sr-only" for="queue-name-' + i + '">Product ' + (i + 1) + ' name</label>' +
          '<input id="queue-name-' + i + '" name="queueName" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="100" value="' + esc(item.name || "New product") + '">' +
          '<button class="btn btn-ghost btn-small" type="button" data-queue-remove="' + i + '" aria-label="Remove ' + esc(item.name || "product") + '">Remove</button>' +
          (item.error ? '<span class="modal-queue-error" role="alert">' + esc(item.error) + "</span>" : "") +
          "</div>";
      }).join("") + "</div>";
  }
  function modalFields() {
    var entity = state.modal.entity;
    if (entity === "card") {
      var card = modalExisting() || {};
      return '<p>Delete \u201C' + esc(card.headline || "this card") + '\u201D' +
        (card.recipientName ? " for " + esc(card.recipientName) : "") +
        (card.senderName ? " from " + esc(card.senderName) : "") + "?</p>" +
        "<p>The card link will stop working for everyone. If they already saved the keepsake image, that image stays theirs. This cannot be undone.</p>";
    }
    var v = modalValues();
    if (entity === "vendor") {
      return '<div class="field"><label for="m-name">Business name</label><input id="m-name" name="name" autocomplete="off" autocorrect="off" spellcheck="false" required maxlength="80" value="' + esc(v.name || "") + '"></div>' +
        '<div class="form-row"><div class="field"><label for="m-location">City / State</label><input id="m-location" name="location" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="80" value="' + esc(v.location || "") + '"></div>' +
        '<div class="field"><label for="m-whatsapp">WhatsApp number</label><input id="m-whatsapp" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" maxlength="20" value="' + esc(v.whatsapp || "") + '"></div></div>' +
        '<div class="field"><label for="m-delivery">Areas you deliver to</label><input id="m-delivery" name="deliveryAreas" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="120" value="' + esc(v.deliveryAreas || "") + '"></div>' +
        '<div class="field"><label for="m-tagline">Profile tagline</label><input id="m-tagline" name="tagline" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="90" placeholder="One line shown on your profile" value="' + esc(v.tagline || "") + '"></div>' +
        '<div class="field"><label for="m-cover">Profile cover colour</label><select id="m-cover" name="cover">' +
          [["", "Auto"], ["rose", "Rose"], ["plum", "Plum"], ["gold", "Gold"], ["olive", "Olive"]].map(function (o) {
            return '<option value="' + o[0] + '"' + ((v.cover || "") === o[0] ? " selected" : "") + ">" + o[1] + "</option>";
          }).join("") + "</select></div>" +
        '<div class="field"><label for="m-desc">About the shop (profile bio)</label><textarea id="m-desc" name="description" autocomplete="off" rows="2" maxlength="300">' + esc(v.description || "") + "</textarea></div>" +
        (isAdmin() ? '<div class="field"><label for="m-owner">Owner email (for claiming this shop)</label><input id="m-owner" name="ownerEmail" type="email" autocomplete="email" maxlength="160" placeholder="owner@example.com" value="' + esc(v.ownerEmail || "") + '"><p class="muted">Owner signs up with this exact email to claim the shop.</p></div>' : "") +
        (isAdmin() ? '<div class="field"><label for="m-status">Status</label><select id="m-status" name="status">' +
          ["pending", "approved", "suspended", "rejected"].map(function (s) {
            return '<option value="' + s + '"' + ((v.status || "approved") === s ? " selected" : "") + ">" + s + "</option>";
          }).join("") + "</select></div>" : "");
    }
    if (entity === "product") {
      var preview = v.image || S.imgSrc(v) || "";
      return (isAdmin() ? '<div class="field"><label for="m-vendor">Vendor</label><select id="m-vendor" name="vendorId">' + vendorOptions(v.vendorId) + "</select></div>" : "") +
        '<div class="field"><label>Photo</label>' +
        '<img id="m-photo-preview" class="modal-photo-preview' + (preview ? "" : " hidden") + '" src="' + esc(preview) + '" alt="Product photo preview">' +
        '<input id="m-photo" name="photo" type="file" accept="image/*,.heic,.heif" ' +
        (state.modal.id ? "" : "multiple ") + 'aria-label="Upload product photo">' +
        '<p class="muted" id="m-photo-status" role="status">' +
        (state.modal.progress ? esc(state.modal.progress) :
          (state.modal.id
            ? (preview ? "Current photo stays unless you choose a new one." : "Choose a clear photo of the product.")
            : "Choose one photo, or choose many photos to add many products at once. Big phone photos are resized for you.")) +
        "</p>" +
        (!state.modal.id && state.modal.restoredDraft && ((state.modal.queue || []).length || (state.modal.draft && state.modal.draft.name))
          ? '<p class="muted"><strong>Draft restored</strong> from this phone. Check it, then save. ' +
            '<button class="btn btn-ghost btn-small" type="button" data-modal="start-fresh">Start fresh</button></p>' : "") +
        (state.modal.droppedDraftItems
          ? '<p class="muted">An old saved photo could not be used and was removed. Please choose the photo again.</p>' : "") +
        queueHtml() + "</div>" +
        '<div class="field"><label for="m-name">Product name</label><input id="m-name" name="name" autocomplete="off" autocorrect="off" spellcheck="false" required maxlength="100" value="' + esc(v.name || "") + '"></div>' +
        '<div class="form-row"><div class="field"><label for="m-category">Category</label><select id="m-category" name="category" autocomplete="off">' +
        CATEGORIES.map(function (c) { return '<option value="' + esc(c) + '"' + (v.category === c ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("") +
        '</select></div><div class="field"><label for="m-price">Price in naira (optional)</label><input id="m-price" name="price" autocomplete="off" type="number" min="0" step="1" inputmode="numeric" value="' + esc(v.price == null ? "" : v.price) + '" placeholder="Optional"></div></div>';
    }
    // combo
    var vendorId = v.vendorId || (isAdmin() ? (visibleVendors()[0] || {}).id : state.session.vendorId);
    var pool = state.db.products.filter(function (p) { return isAdmin() ? true : String(p.vendorId) === String(state.session.vendorId); });
    var checks = pool.map(function (p) {
      var checked = (v.items || []).map(String).indexOf(String(p.id)) !== -1;
      return '<label class="modal-check"><input type="checkbox" name="items" value="' + esc(p.id) + '"' + (checked ? " checked" : "") + "> " + esc(p.name) + "</label>";
    }).join("");
    return (isAdmin() ? '<div class="field"><label for="m-vendor">Vendor</label><select id="m-vendor" name="vendorId">' + vendorOptions(vendorId) + "</select></div>" : "") +
      '<div class="field"><label for="m-name">Combo name</label><input id="m-name" name="name" autocomplete="off" autocorrect="off" spellcheck="false" required maxlength="80" value="' + esc(v.name || "") + '" placeholder="Her Birthday Glow"></div>' +
      '<div class="field"><label for="m-desc">Description</label><input id="m-desc" name="description" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="160" value="' + esc(v.description || "") + '"></div>' +
      '<div class="field"><label for="m-price">Combo price in naira (optional)</label><input id="m-price" name="price" autocomplete="off" type="number" min="0" step="1" inputmode="numeric" value="' + esc(v.price == null ? "" : v.price) + '" placeholder="Leave empty to add up item prices"><p class="muted">Empty = item prices added up.</p></div>' +
      '<div class="field"><label>Items in this combo (tick 2 or more)</label><div class="modal-check-list">' +
      (checks || '<span class="muted">Add products first, then build combos from them.</span>') + "</div></div>";
  }

  function modalPreviewHtml() {
    var m = state.modal, item = modalExisting() || {};
    var vendor = S.vendorById(state.db, item.vendorId);
    var src = S.imgSrc(item);
    var head = (src ? '<img class="modal-preview-photo" src="' + esc(src) + '" alt="' + esc(item.name || "") + '">'
      : '<div class="modal-preview-photo modal-preview-empty" aria-hidden="true">' + esc(S.initials(item.name)) + "</div>") +
      '<div class="modal-preview-title">' +
      '<span class="dash-price">' + esc(m.entity === "combo" ? S.comboPriceLabel(state.db, item) : S.priceLabel(item)) + "</span></div>" +
      (vendor ? '<p class="dash-meta">by ' + esc(vendor.name) + (vendor.location ? " · " + esc(vendor.location) : "") + "</p>" : "") +
      (item.description ? '<p class="modal-preview-desc">' + esc(item.description) + "</p>" : "");
    if (m.entity === "product") {
      return head + '<dl class="modal-preview-facts">' +
        (item.category ? "<div><dt>Category</dt><dd>" + esc(item.category) + "</dd></div>" : "") +
        "<div><dt>Price</dt><dd>" + esc(S.priceLabel(item)) + "</dd></div></dl>" +
        '<p class="muted">This is how customers see it. Tap Edit product to change photo, name, category or price.</p>';
    }
    var items = (item.items || []).map(function (id) { return S.productById(state.db, id); }).filter(Boolean);
    return head + '<h3 class="modal-preview-h">Items in this combo (' + items.length + ")</h3>" +
      (items.length ? '<ul class="modal-preview-items">' + items.map(function (p) {
        var psrc = S.imgSrc(p);
        return "<li>" + (psrc ? '<img src="' + esc(psrc) + '" alt="" loading="lazy">'
          : '<span class="dash-avatar" aria-hidden="true">' + esc(S.initials(p.name)) + "</span>") +
          '<span class="modal-preview-item-main"><strong>' + esc(p.name) + "</strong>" +
          (p.category ? '<span class="dash-meta">' + esc(p.category) + "</span>" : "") + "</span>" +
          '<span class="dash-price">' + esc(S.priceLabel(p)) + "</span></li>";
      }).join("") + "</ul>"
      : '<p class="muted">No items linked yet. Tap Edit combo to tick the items.</p>') +
      '<p class="muted">This is how customers see it. Tap Edit combo to change name, price or items.</p>';
  }
  function modalHtml() {
    if (!state.modal) return "";
    var m = state.modal;
    var existing = modalExisting();
    var labels = { product: "product", combo: "combo", card: "card", vendor: isAdmin() ? "vendor" : "shop" };
    var title = m.entity === "card" ? "Delete card" : m.view ? (existing ? existing.name : labels[m.entity]) : (existing ? "Edit " : "Add ") + labels[m.entity];
    var canDelete = !!existing && (m.entity !== "vendor" || isAdmin());
    var busy = (m.busy || m.photoBusy) ? " disabled" : "";
    var bulkCount = m.entity === "product" && !m.id ? (m.queue || []).length : 0;
    var saveLabel = m.busy ? (m.progress || "Saving…")
      : m.photoBusy ? "Preparing photo…"
      : bulkCount > 1 ? "Save all " + bulkCount + " products"
      : m.error && m.entity === "product" ? "Retry save"
      : "Save " + labels[m.entity];
    var footer;
    if (m.view) {
      footer = '<button class="btn btn-ghost" type="button" data-modal="close">Close</button>' +
        '<span style="flex:1"></span>' +
        '<button class="btn btn-rose" type="button" data-modal="edit">Edit ' + labels[m.entity] + "</button>";
    } else if (m.confirmDelete && canDelete) {
      footer = '<button class="btn btn-ghost" type="button" data-modal="keep"' + busy + ">Keep " + labels[m.entity] + "</button>" +
        '<span style="flex:1"></span>' +
        '<button class="btn btn-danger" type="button" data-modal="confirm-delete"' + busy + ">" + (m.busy ? "Deleting…" : "Yes, delete") + "</button>";
    } else {
      footer = (canDelete ? '<button class="btn btn-danger" type="button" data-modal="delete"' + busy + ">Delete</button>" : "") +
        '<span style="flex:1"></span>' +
        '<button class="btn btn-ghost" type="button" data-modal="close"' + busy + ">Cancel</button>" +
        '<button class="btn btn-rose" type="submit"' + busy + ">" + esc(saveLabel) + "</button>";
    }
    return '<div class="dash-modal-overlay" id="dash-modal-overlay">' +
      '<form class="dash-modal" id="modal-form" autocomplete="off" role="dialog" aria-modal="true" aria-labelledby="dash-modal-title">' +
      '<div class="dash-modal-head"><h2 id="dash-modal-title">' + esc(title) + "</h2>" +
      '<button class="dash-modal-x" type="button" data-modal="close" aria-label="Close"' + busy + ">" + window.SurpriseIcons.icon("x") + "</button></div>" +
      '<div class="dash-modal-body">' +
      (m.error ? '<div class="notice error" role="alert"><span>' + esc(m.error) +
        (m.entity === "product" && !m.confirmDelete ? " Your draft is saved on this phone." : "") + "</span></div>" +
        (m.entity === "product" && lastDiagnostic
          ? '<div class="upload-diagnostic"><strong>Diagnostic code:</strong> <code>' + esc(lastDiagnostic.code) +
            "</code> · step <code>" + esc(lastDiagnostic.step) + "</code>" +
            (lastDiagnostic.status ? " · status " + esc(lastDiagnostic.status) : "") +
            ' <button class="btn btn-ghost btn-small" type="button" data-modal="copy-diagnostic">Copy diagnostic</button>' +
            ' <button class="btn btn-ghost btn-small" type="button" data-modal="start-fresh">Start fresh</button></div>'
          : "") : "") +
      (m.progress && !m.error ? '<div class="notice" role="status">' + esc(m.progress) + "</div>" : "") +
      (m.confirmDelete && canDelete
        ? (m.entity === "card" ? "" : '<div class="notice error" role="alert"><strong>Delete ' + esc(existing.name || labels[m.entity]) + "?</strong> This cannot be undone." +
          (m.entity === "vendor" ? " Their products and combos will also be removed." : "") + "</div>")
        : "") +
      (m.view ? modalPreviewHtml() : modalFields()) +
      '</div><div class="dash-modal-footer">' + footer + "</div></form></div>";
  }
  function modalFail(err) {
    if (!lastDiagnostic || Date.now() - Date.parse(lastDiagnostic.time || 0) > 5000) {
      recordDiagnostic("modal_save", err, { queue: state.modal && state.modal.queue ? state.modal.queue.length : 0 });
    }
    if (!state.modal) { notice("error", err.message); render(); return; }
    state.modal.busy = false;
    state.modal.progress = "";
    state.modal.error = err.status === 401
      ? "Your login expired. Close this, log in again, then tap Add product. Your draft will be restored."
      : err.message;
    captureDraft(); saveProductDraft();
    render();
  }
  function submitModal(e) {
    e.preventDefault();
    if (!state.modal || state.modal.busy || state.modal.confirmDelete) return;
    captureDraft();
    var m = state.modal;
    var v = modalValues();
    var existing = modalExisting();
    var priceRaw = v.price == null ? "" : String(v.price).trim();
    if ((m.entity === "product" || m.entity === "combo") && priceRaw !== "" &&
        (!isFinite(Number(priceRaw)) || Number(priceRaw) < 0)) {
      m.error = "Enter a valid price in naira, or leave it empty.";
      render();
      return;
    }
    if (m.entity === "combo" && (v.items || []).length < 2) {
      m.error = "Tick at least 2 items for a combo.";
      render();
      return;
    }
    if (m.entity === "product" && !existing && (m.queue || []).length > 1) {
      submitBulkProducts(m, v, priceRaw);
      return;
    }
    if (m.entity === "product" && !existing && (m.queue || []).length === 1) {
      m.draft = Object.assign({}, m.draft || {}, {
        image: m.queue[0].image,
        name: String(m.queue[0].name || v.name || "").trim()
      });
      v = modalValues();
    }
    m.busy = true;
    m.error = "";
    m.progress = "Saving… keep this page open.";
    render();
    var photoReady = modalPhotoPromise || Promise.resolve(null);
    photoReady.then(function () {
      var vals = modalValues();
      var data;
      if (m.entity === "vendor") {
        data = {
          name: String(vals.name || "").trim(),
          location: String(vals.location || "").trim(),
          whatsapp: String(vals.whatsapp || "").trim(),
          deliveryAreas: String(vals.deliveryAreas || "").trim(),
          tagline: String(vals.tagline || "").trim(),
          cover: String(vals.cover || "").trim(),
          description: String(vals.description || "").trim()
        };
        if (isAdmin()) {
          data.status = String(vals.status || "approved");
          data.ownerEmail = String(vals.ownerEmail || "").trim().toLowerCase();
        }
        if (existing) data.id = existing.id;
        else { data.id = uid("vendor"); data.slug = slugify(data.name); data.photo = ""; data.image = ""; data.imageKey = ""; }
      } else if (m.entity === "product") {
        data = {
          name: String(vals.name || "").trim(),
          category: String(vals.category || "Other"),
          price: priceRaw === "" ? null : Number(priceRaw),
          vendorId: isAdmin() ? String(vals.vendorId) : state.session.vendorId
        };
        if (vals.image) { data.image = vals.image; data.imageKey = ""; }
        else if (!existing) { data.image = ""; data.imageKey = ""; }
        data.id = existing ? existing.id : uid("product");
      } else {
        var items = (vals.items || []).map(String);
        var first = S.productById(state.db, items[0]);
        data = {
          name: String(vals.name || "").trim(),
          description: String(vals.description || "").trim(),
          price: priceRaw === "" ? null : Number(priceRaw),
          vendorId: isAdmin() ? String(vals.vendorId) : state.session.vendorId,
          items: items
        };
        if (!existing) {
          data.image = first && /^data:image\//.test(first.image || "") ? first.image : "";
          data.imageKey = first && !data.image ? first.imageKey || "" : "";
        }
        data.id = existing ? existing.id : uid("combo");
      }
      m.savedName = data.name; m.savedVendorId = data.vendorId || (existing && existing.id) || state.session.vendorId;
      return mutate(m.entity, existing ? "update" : "create", data);
    }).then(function (result) {
      if (result && result.record && result.record.name) m.savedName = result.record.name;
      if (result && result.renamedFrom) m.renamedFrom = result.renamedFrom;
      if (m.entity === "product") {
        var found = state.db && state.db.products.some(function (prod) {
          return String(prod.vendorId) === String(m.savedVendorId) &&
            String(prod.name).toLowerCase() === String(m.savedName || "").toLowerCase();
        });
        if (!found && result && result.refreshFailed) {
          // Saved on server, list refresh failed: still success, View shop fresh.
        }
        if (!m.id) { clearProductDraft(); m.queue = []; }
      }
      var renamedNote = m.renamedFrom
        ? "Saved as “" + (m.savedName || "Item") + "” because “" + m.renamedFrom + "” already exists in your shop. "
        : "";
      var msgs = {
        product: "Added. " + renamedNote + "“" + (m.savedName || "Product") + "” is now live on your shop.",
        combo: "Added. " + renamedNote + "“" + (m.savedName || "Combo") + "” is now live on your shop.",
        vendor: "Shop saved. Changes are now live."
      };
      state.modal = null;
      notice("success", msgs[m.entity], { href: shopLinkFor(m.savedVendorId), text: "View shop" });
      render();
    }).catch(modalFail);
  }
  function submitBulkProducts(m, v, priceRaw) {
    var vendorId = isAdmin() ? String(v.vendorId) : state.session.vendorId;
    var category = String(v.category || "Other");
    var price = priceRaw === "" ? null : Number(priceRaw);
    var queue = m.queue.slice();
    var total = queue.length;
    var done = 0, failed = 0, renamed = 0;
    m.busy = true; m.error = "";
    m.progress = "Saving 0 of " + total + "… keep this page open.";
    render();
    var chain = Promise.resolve();
    queue.forEach(function (item) {
      chain = chain.then(function () {
        if (!state.modal) return;
        m.progress = "Saving " + (done + failed + 1) + " of " + total + ": " + (item.name || "New product") + "…";
        render();
        return mutate("product", "create", {
          id: uid("product"),
          name: String(item.name || "New product").trim() || "New product",
          category: category, price: price, vendorId: vendorId,
          image: item.image || "", imageKey: ""
        }, { skipRefresh: true }).then(function (result) {
          done++;
          if (result && result.renamedFrom) renamed++;
          item.saved = true; item.error = "";
          m.queue = m.queue.filter(function (q) { return q !== item; });
          saveProductDraft();
        }).catch(function (err) {
          failed++;
          item.error = err.status === 401 ? "Login expired. Log in again, then retry." : err.message;
          saveProductDraft();
        });
      });
    });
    chain.then(function () {
      return loadLive().catch(function () { return null; });
    }).then(function () {
      if (!state.modal) return;
      m.busy = false; m.progress = "";
      if (!m.queue.length) {
        clearProductDraft();
        state.modal = null;
        notice("success", "Added. " + done + " products are now live on your shop." +
          (renamed ? " " + renamed + " had a name already in your shop, so " + (renamed === 1 ? "it was" : "they were") + " saved with (2), (3) added to the name." : ""),
          { href: shopLinkFor(vendorId), text: "View shop" });
      } else {
        m.error = done + " saved. " + failed + " did not save. Fix the ones below, then tap Retry save.";
        saveProductDraft();
      }
      render();
    });
  }
  function deleteFromModal() {
    if (!state.modal || state.modal.busy) return;
    var m = state.modal;
    var existing = modalExisting();
    if (!existing) return;
    m.busy = true;
    m.error = "";
    render();
    if (m.entity === "card") {
      var finishCardDelete = function () {
        state.modal = null;
        notice("success", "Card deleted. Its link no longer works.");
        if (state.mode === "live") {
          state.cardStats = null;
          state.cardStatsState = "idle";
          render();
          loadCardStats();
        } else render();
      };
      if (state.mode !== "live") {
        var stats = state.cardStats;
        if (stats && stats.recent) {
          var removed = stats.recent.filter(function (r) { return r.slug === existing.slug; })[0];
          stats.recent = stats.recent.filter(function (r) { return r.slug !== existing.slug; });
          stats.totalCards = Math.max(0, (stats.totalCards || 0) - 1);
          stats.totalViews = Math.max(0, (stats.totalViews || 0) - ((removed && removed.views) || 0));
        }
        finishCardDelete();
        return;
      }
      api("/api/cards?slug=" + encodeURIComponent(existing.slug), { method: "DELETE" })
        .then(finishCardDelete).catch(modalFail);
      return;
    }
    mutate(m.entity, "delete", { id: existing.id }).then(function () {
      state.modal = null;
      notice("success", m.entity + " deleted.");
      render();
    }).catch(modalFail);
  }
  function bindModal() {
    var overlay = document.getElementById("dash-modal-overlay");
    if (!overlay || !state.modal) return;
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay && !state.modal.busy) closeModal();
    });
    Array.prototype.forEach.call(overlay.querySelectorAll("[data-modal]"), function (btn) {
      btn.addEventListener("click", function () {
        var act = btn.getAttribute("data-modal");
        if (state.modal.busy) return;
        if (act === "start-fresh") {
          clearProductDraft();
          state.modal.draft = null;
          state.modal.queue = [];
          state.modal.error = "";
          state.modal.progress = "Fresh start. Choose a photo, add name and price, then save.";
          state.modal.restoredDraft = false;
          state.modal.droppedDraftItems = 0;
          modalPhotoPromise = null;
          render();
        }
        else if (act === "copy-diagnostic") {
          var text = diagnosticText();
          var doneCopy = function () {
            state.modal.progress = "Diagnostic copied. Paste it to Goodness on WhatsApp.";
            render();
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(doneCopy).catch(function () {
              window.prompt("Copy this diagnostic:", text);
            });
          } else window.prompt("Copy this diagnostic:", text);
        }
        else if (act === "close") closeModal();
        else if (act === "edit") {
          state.modal.view = false;
          state.modal.error = "";
          render();
          var x = root.querySelector(".dash-modal-x");
          if (x) x.focus();
        }
        else if (act === "delete") {
          captureDraft();
          state.modal.confirmDelete = true;
          state.modal.error = "";
          render();
          var keep = root.querySelector('[data-modal="keep"]');
          if (keep) keep.focus();
        } else if (act === "keep") {
          state.modal.confirmDelete = false;
          render();
        } else if (act === "confirm-delete") deleteFromModal();
      });
    });
    var form = document.getElementById("modal-form");
    if (form) form.addEventListener("submit", submitModal);
    overlay.addEventListener("focusin", function (e) {
      var el = e.target;
      if (!el || !/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.type === "checkbox" || el.type === "file") return;
      setTimeout(function () {
        if (document.activeElement === el && el.scrollIntoView) {
          el.scrollIntoView({ block: "center", behavior: "smooth" });
        }
      }, 350);
    });
    Array.prototype.forEach.call(overlay.querySelectorAll("[data-queue-remove]"), function (btn) {
      btn.addEventListener("click", function () {
        captureDraft();
        state.modal.queue.splice(Number(btn.getAttribute("data-queue-remove")), 1);
        saveProductDraft();
        render();
      });
    });
    var photo = document.getElementById("m-photo");
    if (photo) photo.addEventListener("change", function () {
      var files = Array.prototype.slice.call(photo.files || []);
      if (!files.length || !state.modal) return;
      captureDraft();
      var bulk = !state.modal.id && files.length > 1;
      state.modal.photoBusy = true;
      state.modal.error = "";
      state.modal.progress = bulk
        ? "Preparing " + files.length + " photos… big photos are resized for you."
        : "Preparing photo… big photos are resized for you.";
      render();
      var prepared = [];
      var chain = Promise.resolve();
      files.forEach(function (file, idx) {
        chain = chain.then(function () {
          if (state.modal) {
            state.modal.progress = "Preparing photo " + (idx + 1) + " of " + files.length + "…";
            var status = document.getElementById("m-photo-status");
            if (status) status.textContent = state.modal.progress;
          }
          return compressImage(file).then(function (image) {
            prepared.push({ name: cleanFileName(file.name), image: image, error: "" });
          }).catch(function (err) {
            prepared.push({ name: cleanFileName(file.name), image: "", error: err.message });
          });
        });
      });
      modalPhotoPromise = chain.then(function () {
        if (!state.modal) return;
        state.modal.photoBusy = false;
        var failures = prepared.filter(function (item) { return item.error; });
        if (bulk || (prepared.length === 1 && state.modal.queue && state.modal.queue.length)) {
          state.modal.queue = (state.modal.queue || []).concat(prepared);
          if (prepared[0] && prepared[0].image) {
            state.modal.draft = Object.assign({}, state.modal.draft || {}, { image: prepared[0].image });
          }
        } else if (prepared[0] && prepared[0].image) {
          state.modal.draft = Object.assign({}, state.modal.draft || {}, { image: prepared[0].image });
          if (!state.modal.id && !(state.modal.draft.name || "").trim()) {
            state.modal.draft.name = prepared[0].name === "New product" ? "" : prepared[0].name;
          }
          state.modal.queue = [];
        }
        state.modal.progress = failures.length
          ? ""
          : bulk ? prepared.length + " photos ready. Edit names, then Save all."
          : "Photo ready.";
        state.modal.error = failures.length
          ? failures.map(function (f) { return f.name + ": " + f.error; }).join(" ")
          : "";
        if (failures.length) {
          recordDiagnostic("photo_prepare", {
            code: /HEIC/i.test(failures[0].error) ? "photo_heic" :
              /too large|40 MB/i.test(failures[0].error) ? "photo_too_large" : "photo_decode_failed",
            message: failures[0].error
          }, { files: files.length, failures: failures.length });
        }
        saveProductDraft();
        render();
      });
    });
    if (state.modalFocus) {
      state.modalFocus = false;
      // Never autofocus a field: on phones that pops the keyboard and
      // AutoFill bar over the form before the vendor has read anything.
      var first = overlay.querySelector('[data-modal="keep"]') || overlay.querySelector(".dash-modal-x");
      if (first) first.focus({ preventScroll: true });
    }
    syncModalViewport();
  }

  function isHeic(file) {
    return /heic|heif/i.test(file.type || "") || /\.(heic|heif)$/i.test(file.name || "");
  }
  function decodePhoto(file) {
    // createImageBitmap with resize avoids decoding a 50MP phone photo
    // at full size into canvas memory, which crashes low-end browsers.
    if (window.createImageBitmap) {
      var attempts = [
        { imageOrientation: "from-image", resizeWidth: 1200, resizeQuality: "high" },
        { imageOrientation: "from-image" },
        {}
      ];
      var tryNext = function (i) {
        if (i >= attempts.length) return Promise.reject(new Error("decode failed"));
        return createImageBitmap(file, attempts[i]).catch(function () { return tryNext(i + 1); });
      };
      return tryNext(0).then(function (bitmap) {
        return { source: bitmap, width: bitmap.width, height: bitmap.height,
          close: function () { if (bitmap.close) bitmap.close(); } };
      });
    }
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        resolve({ source: img, width: img.naturalWidth || img.width,
          height: img.naturalHeight || img.height,
          close: function () { URL.revokeObjectURL(url); } });
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("decode failed")); };
      img.src = url;
    });
  }
  function compressImage(file) {
    if (!file) return Promise.resolve("");
    if (file.size > 40 * 1024 * 1024) {
      return Promise.reject(new Error("This photo is over 40 MB. Please screenshot it or choose a smaller copy, then try again."));
    }
    if (file.type && file.type.indexOf("image/") !== 0 && !isHeic(file)) {
      return Promise.reject(new Error("That file is not a photo. Please choose a JPG or PNG photo."));
    }
    return decodePhoto(file).then(function (decoded) {
      try {
        if (!decoded.width || !decoded.height) throw new Error("empty");
        var dims = [1000, 900, 800, 700, 600, 500, 420, 340];
        var qualities = [0.78, 0.72, 0.66, 0.6, 0.54, 0.48, 0.42, 0.38];
        var output = "";
        for (var attempt = 0; attempt < dims.length; attempt++) {
          var maxDim = dims[attempt];
          var scale = Math.min(1, maxDim / Math.max(decoded.width, decoded.height));
          var canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(decoded.width * scale));
          canvas.height = Math.max(1, Math.round(decoded.height * scale));
          var ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(decoded.source, 0, 0, canvas.width, canvas.height);
          output = canvas.toDataURL("image/jpeg", qualities[attempt]);
          if (output.length <= 240000) break;
        }
        if (!output || output.length > 440000) {
          throw new Error("This photo is still too large after resizing. Please screenshot it and upload the screenshot.");
        }
        return output;
      } finally {
        decoded.close();
      }
    }).catch(function (err) {
      if (err && /too large after/.test(err.message || "")) throw err;
      if (isHeic(file)) {
        throw new Error("This is an iPhone HEIC photo and this browser cannot open it. Open the photo, screenshot it, then upload the screenshot. Or change iPhone Camera format to Most Compatible.");
      }
      throw new Error("That photo could not be opened. Please screenshot it and upload the screenshot, or choose a JPG photo.");
    });
  }

  // Keep the modal inside the visible area when the phone keyboard
  // opens: size the overlay to visualViewport so the footer with
  // Save/Cancel stays above the keyboard instead of behind it.
  function syncModalViewport() {
    var overlay = document.getElementById("dash-modal-overlay");
    if (!overlay) return;
    var vv = window.visualViewport;
    if (vv) {
      overlay.style.height = vv.height + "px";
      overlay.style.top = vv.offsetTop + "px";
      overlay.style.bottom = "auto";
    } else {
      overlay.style.height = ""; overlay.style.top = ""; overlay.style.bottom = "";
    }
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", syncModalViewport);
    window.visualViewport.addEventListener("scroll", syncModalViewport);
  }

  function bindTab() {
    Array.prototype.forEach.call(root.querySelectorAll("[data-act]"), function (btn) {
      btn.addEventListener("click", function () {
        var act = btn.getAttribute("data-act"), id = btn.getAttribute("data-id");
        var done = function (msg) { return function () { notice("success", msg); render(); }; };
        var fail = function (err) { notice("error", err.message); render(); };
        if (act === "approve") mutate("vendor", "update", { id: id, status: "approved" }).then(done("Vendor approved. Their shop is now public.")).catch(fail);
        else if (act === "reject") mutate("vendor", "update", { id: id, status: "rejected" }).then(done("Vendor rejected.")).catch(fail);
        else if (act === "suspend") mutate("vendor", "update", { id: id, status: "suspended" }).then(done("Vendor suspended. Their shop is hidden.")).catch(fail);
        else if (act === "add-vendor" || act === "edit-vendor") openModal("vendor", act === "add-vendor" ? null : id, btn);
        else if (act === "view-product") openModal("product", id, btn, "view");
        else if (act === "add-product" || act === "edit-product") openModal("product", act === "add-product" ? null : id, btn);
        else if (act === "view-combo") openModal("combo", id, btn, "view");
        else if (act === "add-combo" || act === "edit-combo") openModal("combo", act === "add-combo" ? null : id, btn);
        else if (act === "delete-card") openModal("card", id, btn);
      });
    });
  }

  function renderWrongRole() {
    var adminSession = isAdmin();
    root.innerHTML = noticeHtml() +
      '<div class="notice error no-toast"><strong>' + (adminSession ? "Admin account." : "Vendor account.") + "</strong> " +
      (adminSession
        ? 'Admin tools live on the dedicated admin page. <a href="/admin">Open the admin page</a>.'
        : 'This page is locked to admins. Your shop tools are on the <a href="/dashboard.html">vendor dashboard</a>.') +
      '</div><p class="dashboard-foot-actions"><a class="btn btn-rose" href="' + (adminSession ? "/admin" : "/dashboard.html") + '">' +
      (adminSession ? "Open admin page" : "Open vendor dashboard") + '</a> ' +
      '<button class="btn btn-ghost" id="logout-btn" type="button">Log out</button></p>';
    document.getElementById("logout-btn").addEventListener("click", logout);
  }
  function render() {
    if (!state.modal) document.body.classList.remove("modal-open");
    if (!state.session) renderAuth();
    else if (ADMIN_PAGE !== isAdmin()) renderWrongRole();
    else renderDashboard();
  }

  root.addEventListener("click", function (e) {
    if (e.target && e.target.hasAttribute && e.target.hasAttribute("data-notice-close")) {
      state.notice = null; render();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (!state.modal) return;
    if (e.key === "Escape" && !state.modal.busy) { closeModal(); return; }
    if (e.key !== "Tab") return;
    var overlay = document.getElementById("dash-modal-overlay");
    if (!overlay) return;
    var focusables = Array.prototype.filter.call(
      overlay.querySelectorAll("button, input, select, textarea, a[href]"),
      function (el) { return !el.disabled && el.offsetParent !== null; }
    );
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // ---------- Boot ----------
  restoreSession();
  fetch("/api/config", { headers: { Accept: "application/json" } })
    .then(function (r) { return r.ok ? r.json() : { configured: false }; })
    .catch(function () { return { configured: false }; })
    .then(function (cfg) {
      state.mode = cfg && cfg.configured ? "live" : "demo";
      if (state.mode === "demo") {
        loadDemo();
        if (state.session && state.session.token !== "demo") state.session = null;
        render();
        return;
      }
      if (state.session && state.session.token && state.session.token !== "demo") {
        ensureFresh(false).then(function (ok) {
          if (!ok || !state.session) { render(); return; }
          return loadLive().then(render).catch(function () {
            clearStaleSession(); render();
          });
        });
      } else {
        state.session = null;
        render();
      }
    });
})();
