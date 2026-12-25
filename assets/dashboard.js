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
    editing: null, // {entity, id}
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
  function notice(type, text) { state.notice = { type: type, text: text }; }
  function noticeHtml() {
    if (!state.notice) return "";
    return '<div class="notice ' + esc(state.notice.type) + '">' + esc(state.notice.text) + "</div>";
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
  function api(path, options) {
    options = options || {};
    options.headers = Object.assign({ "Content-Type": "application/json", Accept: "application/json" }, options.headers || {});
    if (state.session && state.session.token) options.headers.Authorization = "Bearer " + state.session.token;
    return fetch(path, options).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok) throw new Error(body.error || ("Request failed (" + r.status + ")"));
        return body;
      });
    });
  }
  function loadLive() {
    return api("/api/auth", { method: "GET" }).then(function (body) {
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

  // ---------- Mutations ----------
  function mutate(entity, action, data) {
    if (state.mode === "live") {
      return api("/api/manage", { method: "POST", body: JSON.stringify({ entity: entity, action: action, data: data }) })
        .then(loadLive);
    }
    return Promise.resolve().then(function () {
      var list = state.db[entity + "s"] || state.db[entity];
      if (entity === "vendor") list = state.db.vendors;
      if (entity === "product") list = state.db.products;
      if (entity === "combo") list = state.db.combos;
      if (action === "create") list.push(data);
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
    });
  }

  // ---------- Auth ----------
  function doLogin(email, password) {
    if (state.mode === "live") {
      return api("/api/auth", { method: "POST", body: JSON.stringify({ action: ADMIN_PAGE ? "admin-login" : "login", email: email, password: password }) })
        .then(function (body) {
          if (ADMIN_PAGE && body.user.role !== "admin") throw new Error("This account is not an admin. Vendors log in on the vendor dashboard.");
          if (!ADMIN_PAGE && body.user.role === "admin") throw new Error("Admin accounts sign in at /admin, not the vendor dashboard.");
          state.session = Object.assign({ token: body.token }, body.user); persistSession(); return loadLive();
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
      return api("/api/auth", { method: "POST", body: JSON.stringify({ action: "admin-signup", email: form.email, password: form.password }) })
        .then(function (body) {
          if (body.token) { state.session = Object.assign({ token: body.token }, body.user); persistSession(); return loadLive(); }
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
          if (body.token) { state.session = Object.assign({ token: body.token }, body.user); persistSession(); return loadLive(); }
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
  function logout() { state.session = null; state.tab = "overview"; state.editing = null; persistSession(); render(); }

  // ---------- Rendering: auth ----------
  function renderAuth() {
    var demoNote = state.mode === "demo"
      ? '<div class="notice"><strong>Local test mode.</strong> Live accounts are not switched on yet, so this dashboard saves only in this browser.' +
        (ADMIN_PAGE
          ? ' Demo admin login: <strong>admin@surprise.test</strong> / <strong>surprise-admin</strong>.'
          : ' Sign up as a vendor here, then approve the shop from the admin page.') + "</div>"
      : '<div class="notice info"><strong>Live mode.</strong> Accounts and shop data are stored securely on the server.</div>';
    if (ADMIN_PAGE) {
      root.innerHTML = noticeHtml() + demoNote +
        '<div class="notice error"><strong>Admin only.</strong> This page is locked to approved Surprise!! admin accounts. Regular users and vendors cannot create an admin account here. Vendors use the <a href="/dashboard.html">vendor dashboard</a>.</div>' +
        '<div class="form-row" style="align-items:start">' +
        '<form class="form-card" id="login-form"><h2>Admin sign in</h2>' +
        '<div class="field"><label for="login-email">Admin email</label><input id="login-email" type="email" required autocomplete="email"></div>' +
        '<div class="field"><label for="login-password">Password</label><input id="login-password" type="password" required autocomplete="current-password"></div>' +
        '<button class="btn btn-wa btn-block" type="submit">Sign in as admin</button></form>' +
        '<form class="form-card" id="admin-signup-form"><h2>Admin sign up</h2>' +
        '<p class="muted">Only an email already approved by the platform owner can create an admin account. Any other email is rejected and no account is created.</p>' +
        '<div class="field"><label for="asu-email">Approved admin email</label><input id="asu-email" type="email" required autocomplete="email"></div>' +
        '<div class="field"><label for="asu-password">Password (8+ characters)</label><input id="asu-password" type="password" required minlength="8" autocomplete="new-password"></div>' +
        '<button class="btn btn-rose btn-block" type="submit">Create admin account</button></form></div>';
    } else {
      root.innerHTML = noticeHtml() + demoNote +
        '<div class="form-row" style="align-items:start">' +
        '<form class="form-card" id="login-form"><h2>Vendor log in</h2>' +
        '<div class="field"><label for="login-email">Email</label><input id="login-email" type="email" required autocomplete="email"></div>' +
        '<div class="field"><label for="login-password">Password</label><input id="login-password" type="password" required autocomplete="current-password"></div>' +
        '<button class="btn btn-wa btn-block" type="submit">Log in</button></form>' +
        '<form class="form-card" id="signup-form"><h2>Vendor sign up</h2>' +
        '<p class="muted">Vendors anywhere in Nigeria can join as founding vendors for their city. Your shop page stays pending until an admin approves it. <strong>Claiming a shop the admin set up for you?</strong> Sign up with the exact email the admin gave you and your business name, and the shop links to you.</p>' +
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

    document.getElementById("login-form").addEventListener("submit", function (e) {
      e.preventDefault();
      doLogin(document.getElementById("login-email").value.trim(), document.getElementById("login-password").value)
        .then(function () { state.notice = null; render(); })
        .catch(function (err) { notice("error", err.message); render(); });
    });
    var adminSignup = document.getElementById("admin-signup-form");
    if (adminSignup) adminSignup.addEventListener("submit", function (e) {
      e.preventDefault();
      doAdminSignup({
        email: document.getElementById("asu-email").value.trim(),
        password: document.getElementById("asu-password").value
      }).then(function () { render(); })
        .catch(function (err) { notice("error", err.message); render(); });
    });
    var signup = document.getElementById("signup-form");
    if (signup) signup.addEventListener("submit", function (e) {
      e.preventDefault();
      doSignup({
        businessName: document.getElementById("su-business").value.trim(),
        location: document.getElementById("su-location").value.trim(),
        whatsapp: document.getElementById("su-whatsapp").value.trim(),
        deliveryAreas: document.getElementById("su-delivery").value.trim(),
        tagline: document.getElementById("su-tagline").value.trim(),
        description: document.getElementById("su-desc").value.trim(),
        email: document.getElementById("su-email").value.trim(),
        password: document.getElementById("su-password").value
      }).then(function () { render(); })
        .catch(function (err) { notice("error", err.message); render(); });
    });
    var reset = document.getElementById("reset-demo");
    if (reset) reset.addEventListener("click", function () {
      localStorage.removeItem(S.DEMO_KEY); loadDemo(); notice("success", "Demo data reset to the Licia Stores catalogue."); render();
    });
  }

  // ---------- Rendering: dashboard ----------
  function badge(status) { return '<span class="badge ' + esc(status) + '">' + esc(status) + "</span>"; }
  function vendorOptions(selected) {
    return visibleVendors().map(function (v) {
      return '<option value="' + esc(v.id) + '"' + (String(v.id) === String(selected) ? " selected" : "") + ">" + esc(v.name) + "</option>";
    }).join("");
  }
  function renderDashboard() {
    var vendor = myVendor();
    var pending = state.db.vendors.filter(function (v) { return v.status === "pending"; }).length;
    var tabs = [["overview", "Overview"], ["vendors", isAdmin() ? "Vendors" : "My shop"], ["products", "Products"], ["combos", "Combos"]];
    if (isAdmin()) tabs.push(["cards", "Card usage"]);
    var html = noticeHtml();
    if (state.mode === "demo") html += '<div class="notice"><strong>Local test mode:</strong> changes save only in this browser and show on the public pages here. Live multi-user mode activates once the server database is connected.</div>';
    html += '<div class="toolbar"><span class="badge ' + (isAdmin() ? "approved" : "pending") + '">' + esc(state.session.role) + "</span>" +
      "<strong>" + esc(state.session.email) + "</strong>" +
      (vendor ? '<span class="muted">' + esc(vendor.name) + "</span> " + badge(vendor.status) : "") +
      '<span style="flex:1"></span><button class="btn btn-ghost btn-small" id="logout-btn" type="button">Log out</button></div>';

    if (!isAdmin() && vendor && vendor.status !== "approved") {
      html += '<div class="notice">Your shop is <strong>' + esc(vendor.status) + "</strong>. " +
        (vendor.status === "pending" ? "An admin must approve it before it appears publicly. You can still prepare your profile, products and combos below." : "Contact the Surprise!! admin on WhatsApp about your shop status.") + "</div>";
    }
    html += '<div class="tabs">' + tabs.map(function (t) {
      return '<button type="button" class="chip' + (state.tab === t[0] ? " active" : "") + '" data-tab="' + t[0] + '">' + t[1] +
        (t[0] === "vendors" && isAdmin() && pending ? " (" + pending + " pending)" : "") + "</button>";
    }).join("") + "</div>";

    if (state.tab === "overview") {
      html += '<div class="stat-grid">' +
        '<div class="stat"><div class="value">' + visibleVendors().length + '</div><div class="muted">Vendors</div></div>' +
        '<div class="stat"><div class="value">' + visibleProducts().length + '</div><div class="muted">Products</div></div>' +
        '<div class="stat"><div class="value">' + visibleCombos().length + '</div><div class="muted">Combos</div></div>' +
        (isAdmin() ? '<div class="stat"><div class="value">' + pending + '</div><div class="muted">Pending approvals</div></div>' : "") +
        "</div>" +
        '<div class="steps">' +
        '<div class="step"><h3>1. Set up the shop</h3><p>Check the business name, city/state, WhatsApp number and the areas you deliver to.</p></div>' +
        '<div class="step"><h3>2. Add products</h3><p>Upload a photo, name, category and price. Leave price empty to show “Get price on WhatsApp”.</p></div>' +
        '<div class="step"><h3>3. Build combos</h3><p>Combine products into gift packages customers can order in one tap. Set each combo price yourself, or leave it empty and the item prices are added up automatically.</p></div>' +
        "</div>" +
        (vendor ? '<p style="margin-top:20px"><a class="btn btn-ghost" href="/vendors/' + encodeURIComponent(vendor.slug) + '">View my public shop page</a></p>' : "");
    }
    if (state.tab === "vendors") html += vendorsTab();
    if (state.tab === "products") html += productsTab();
    if (state.tab === "combos") html += combosTab();
    if (state.tab === "cards" && isAdmin()) html += cardsTab();

    root.innerHTML = html;
    document.getElementById("logout-btn").addEventListener("click", logout);
    Array.prototype.forEach.call(root.querySelectorAll("[data-tab]"), function (btn) {
      btn.addEventListener("click", function () {
        state.tab = btn.getAttribute("data-tab"); state.editing = null; state.notice = null; render();
        if (state.tab === "cards") loadCardStats();
      });
    });
    bindTab();
  }

  function loadCardStats() {
    if (state.mode !== "live") {
      state.cardStatsError = "Card usage tracking works in live mode once the shared_cards table exists. Run supabase-shared-cards.sql in the Supabase SQL Editor.";
      render();
      return;
    }
    api("/api/cards?action=stats").then(function (body) {
      state.cardStats = body; state.cardStatsError = ""; render();
    }).catch(function (err) {
      state.cardStats = null;
      state.cardStatsError = /being set up/i.test(err.message)
        ? "Card links are not set up yet. Run supabase-shared-cards.sql once in Supabase (project surprise, SQL Editor), then come back here."
        : err.message;
      render();
    });
  }
  function cardsTab() {
    var s = state.cardStats;
    var html = '<h2 style="margin-top:0">Christmas card usage</h2>' +
      '<p class="muted">Cards people created at <a href="/send-christmas-card">/send-christmas-card</a>. Sender email is tracking only and is never shown to recipients.</p>';
    if (state.cardStatsError) return html + '<div class="notice error">' + esc(state.cardStatsError) + "</div>";
    if (!s) return html + '<p class="muted">Loading card usage…</p>';
    html += '<div class="stat-grid">' +
      '<div class="stat"><div class="value">' + s.totalCards + '</div><div class="muted">Cards created</div></div>' +
      '<div class="stat"><div class="value">' + s.totalViews + '</div><div class="muted">Card views</div></div>' +
      '<div class="stat"><div class="value">' + s.uniqueSenders + '</div><div class="muted">Unique senders</div></div></div>';
    var rows = (s.recent || []).map(function (r) {
      return "<tr><td><strong>" + esc(r.senderName || "") + '</strong><br><span class="muted">' + esc(r.senderEmail || "") + "</span></td>" +
        "<td>" + esc(r.group || "") + "<br>" + (r.isCustom ? "Custom" : "Shuffled") + "</td>" +
        '<td><a href="/c/' + esc(r.slug) + '" target="_blank" rel="noopener">/c/' + esc(r.slug) + "</a></td>" +
        "<td>" + r.views + "</td><td>" + esc(r.createdAt ? new Date(r.createdAt).toLocaleString() : "") + "</td></tr>";
    }).join("");
    html += '<div class="table-wrap"><table><thead><tr><th>Sender</th><th>For / type</th><th>Card link</th><th>Views</th><th>Created</th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="5">No cards created yet. Share /send-christmas-card to get the first ones.</td></tr>') +
      "</tbody></table></div>";
    return html;
  }
  function vendorsTab() {
    var rows = visibleVendors().map(function (v) {
      var actions = "";
      if (isAdmin()) {
        if (v.status !== "approved") actions += '<button class="btn btn-rose btn-small" data-act="approve" data-id="' + esc(v.id) + '">Approve</button>';
        if (v.status === "pending") actions += '<button class="btn btn-ghost btn-small" data-act="reject" data-id="' + esc(v.id) + '">Reject</button>';
        if (v.status === "approved") actions += '<button class="btn btn-ghost btn-small" data-act="suspend" data-id="' + esc(v.id) + '">Suspend</button>';
      }
      actions += '<button class="btn btn-ghost btn-small" data-act="edit-vendor" data-id="' + esc(v.id) + '">Edit</button>';
      if (isAdmin()) actions += '<button class="btn btn-danger btn-small" data-act="delete-vendor" data-id="' + esc(v.id) + '">Delete</button>';
      return "<tr><td><strong>" + esc(v.name) + '</strong><br><span class="muted">/vendors/' + esc(v.slug) + "</span></td>" +
        "<td>" + esc(v.location || "") + "<br>" + esc(v.whatsapp || "") + (isAdmin() ? '<br><span class="muted">Owner: ' + esc(v.ownerEmail || "not set") + "</span>" : "") + "</td><td>" + badge(v.status) + "</td>" +
        '<td><div class="row-actions">' + actions + "</div></td></tr>";
    }).join("");
    var editing = state.editing && state.editing.entity === "vendor"
      ? state.db.vendors.filter(function (v) { return String(v.id) === String(state.editing.id); })[0] : null;
    var form = "";
    if (isAdmin() || editing) {
      var v = editing || {};
      form = '<form class="form-card" id="vendor-form" style="margin-top:24px"><h2>' + (editing ? "Edit vendor" : "Add vendor") + "</h2>" +
        '<div class="field"><label>Business name</label><input name="name" required maxlength="80" value="' + esc(v.name || "") + '"></div>' +
        '<div class="form-row"><div class="field"><label>City / State</label><input name="location" maxlength="80" value="' + esc(v.location || "") + '"></div>' +
        '<div class="field"><label>WhatsApp number</label><input name="whatsapp" maxlength="20" value="' + esc(v.whatsapp || "") + '"></div></div>' +
        '<div class="field"><label>Areas you deliver to</label><input name="deliveryAreas" maxlength="120" value="' + esc(v.deliveryAreas || "") + '"></div>' +
        '<div class="field"><label>Profile tagline</label><input name="tagline" maxlength="90" placeholder="One line shown on your profile" value="' + esc(v.tagline || "") + '"></div>' +
        '<div class="field"><label>Profile cover colour</label><select name="cover">' +
          [["", "Auto"], ["rose", "Rose"], ["plum", "Plum"], ["gold", "Gold"], ["olive", "Olive"]].map(function (o) {
            return '<option value="' + o[0] + '"' + ((v.cover || "") === o[0] ? " selected" : "") + ">" + o[1] + "</option>";
          }).join("") + "</select></div>" +
        '<div class="field"><label>About the shop (profile bio)</label><textarea name="description" rows="2" maxlength="300">' + esc(v.description || "") + "</textarea></div>" +
        (isAdmin() ? '<div class="field"><label>Owner email (for claiming this shop)</label><input name="ownerEmail" type="email" maxlength="160" placeholder="owner@example.com" value="' + esc(v.ownerEmail || "") + '"><p class="muted">The owner signs up with this exact email to take over this shop. Leave blank until you know it. Changing it unlinks the previous owner.</p></div>' : "") +
        (isAdmin() ? '<div class="field"><label>Status</label><select name="status">' +
          ["pending", "approved", "suspended", "rejected"].map(function (s) {
            return '<option value="' + s + '"' + ((v.status || "approved") === s ? " selected" : "") + ">" + s + "</option>";
          }).join("") + "</select></div>" : "") +
        '<div class="row-actions"><button class="btn btn-wa" type="submit">' + (editing ? "Save vendor" : "Add vendor") + "</button>" +
        (editing ? '<button class="btn btn-ghost" type="button" id="cancel-edit">Cancel</button>' : "") + "</div></form>";
    }
    return '<div class="table-wrap"><table><thead><tr><th>Vendor</th><th>City / WhatsApp</th><th>Status</th><th>Actions</th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="4">No vendors yet.</td></tr>') + "</tbody></table></div>" + form;
  }

  function productsTab() {
    var rows = visibleProducts().map(function (p) {
      var vendor = S.vendorById(state.db, p.vendorId);
      return '<tr><td><img class="thumb" src="' + esc(S.imgSrc(p)) + '" alt=""></td>' +
        "<td><strong>" + esc(p.name) + '</strong><br><span class="muted">' + esc(p.category || "") + (vendor ? " · " + esc(vendor.name) : "") + "</span></td>" +
        "<td>" + esc(S.priceLabel(p)) + '</td><td><div class="row-actions">' +
        '<button class="btn btn-ghost btn-small" data-act="edit-product" data-id="' + esc(p.id) + '">Edit</button>' +
        '<button class="btn btn-danger btn-small" data-act="delete-product" data-id="' + esc(p.id) + '">Delete</button></div></td></tr>';
    }).join("");
    var editing = state.editing && state.editing.entity === "product"
      ? state.db.products.filter(function (p) { return String(p.id) === String(state.editing.id); })[0] : null;
    var p = editing || {};
    var form = '<form class="form-card" id="product-form" style="margin-top:24px"><h2>' + (editing ? "Edit product" : "Add product") + "</h2>" +
      (isAdmin() ? '<div class="field"><label>Vendor</label><select name="vendorId">' + vendorOptions(p.vendorId) + "</select></div>" : "") +
      '<div class="field"><label>Product name</label><input name="name" required maxlength="100" value="' + esc(p.name || "") + '"></div>' +
      '<div class="form-row"><div class="field"><label>Category</label><select name="category">' +
      CATEGORIES.map(function (c) { return '<option value="' + esc(c) + '"' + (p.category === c ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("") +
      '</select></div><div class="field"><label>Price in naira (optional)</label><input name="price" type="number" min="0" step="1" value="' + esc(p.price == null ? "" : p.price) + '" placeholder="Leave empty for WhatsApp price"></div></div>' +
      '<div class="field"><label>Photo</label><input name="photo" type="file" accept="image/*">' +
      (editing && S.imgSrc(p) ? '<p class="muted">Current photo stays unless you choose a new one.</p>' : "") + "</div>" +
      '<div class="row-actions"><button class="btn btn-wa" type="submit">' + (editing ? "Save product" : "Add product") + "</button>" +
      (editing ? '<button class="btn btn-ghost" type="button" id="cancel-edit">Cancel</button>' : "") + "</div></form>";
    return '<div class="table-wrap"><table><thead><tr><th>Photo</th><th>Product</th><th>Price</th><th>Actions</th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="4">No products yet. Add your first product below.</td></tr>') + "</tbody></table></div>" + form;
  }

  function combosTab() {
    var rows = visibleCombos().map(function (c) {
      var names = (c.items || []).map(function (id) { var p = S.productById(state.db, id); return p ? p.name : null; }).filter(Boolean);
      return '<tr><td><img class="thumb" src="' + esc(S.imgSrc(c)) + '" alt=""></td>' +
        "<td><strong>" + esc(c.name) + '</strong><br><span class="muted">' + esc(names.join(" + ")) + "</span></td>" +
        "<td>" + esc(S.comboPriceLabel(state.db, c)) + "</td>" +
        '<td><div class="row-actions"><button class="btn btn-ghost btn-small" data-act="edit-combo" data-id="' + esc(c.id) + '">Edit</button>' +
        '<button class="btn btn-danger btn-small" data-act="delete-combo" data-id="' + esc(c.id) + '">Delete</button></div></td></tr>';
    }).join("");
    var editing = state.editing && state.editing.entity === "combo"
      ? state.db.combos.filter(function (c) { return String(c.id) === String(state.editing.id); })[0] : null;
    var c = editing || {};
    var vendorId = c.vendorId || (isAdmin() ? (visibleVendors()[0] || {}).id : state.session.vendorId);
    var pool = state.db.products.filter(function (p) { return isAdmin() ? true : String(p.vendorId) === String(state.session.vendorId); });
    var checks = pool.map(function (p) {
      var checked = (c.items || []).map(String).indexOf(String(p.id)) !== -1;
      return '<label style="display:flex;gap:8px;align-items:center;padding:6px 0"><input type="checkbox" name="items" value="' + esc(p.id) + '"' + (checked ? " checked" : "") + "> " + esc(p.name) + "</label>";
    }).join("");
    var form = '<form class="form-card" id="combo-form" style="margin-top:24px;max-width:720px"><h2>' + (editing ? "Edit combo" : "Create combo") + "</h2>" +
      (isAdmin() ? '<div class="field"><label>Vendor</label><select name="vendorId">' + vendorOptions(vendorId) + "</select></div>" : "") +
      '<div class="field"><label>Combo name</label><input name="name" required maxlength="80" value="' + esc(c.name || "") + '" placeholder="Her Birthday Glow"></div>' +
      '<div class="field"><label>Description</label><input name="description" maxlength="160" value="' + esc(c.description || "") + '"></div>' +
      '<div class="field"><label>Combo price in naira (optional)</label><input name="price" type="number" min="0" step="1" value="' + esc(c.price == null ? "" : c.price) + '" placeholder="Leave empty to add up item prices"><p class="muted">Your price for the whole combo. Leave empty and the site adds up the item prices, or shows Get price on WhatsApp if any item has no price yet.</p></div>' +
      '<div class="field"><label>Items in this combo (tick 2 or more)</label><div style="max-height:240px;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:10px 14px">' +
      (checks || '<span class="muted">Add products first, then build combos from them.</span>') + "</div></div>" +
      '<div class="row-actions"><button class="btn btn-wa" type="submit">' + (editing ? "Save combo" : "Create combo") + "</button>" +
      (editing ? '<button class="btn btn-ghost" type="button" id="cancel-edit">Cancel</button>' : "") + "</div></form>";
    return '<div class="table-wrap"><table><thead><tr><th>Photo</th><th>Combo</th><th>Price</th><th>Actions</th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="4">No combos yet. Create your first combo below.</td></tr>') + "</tbody></table></div>" + form;
  }

  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      if (!file) return resolve("");
      if (file.size > 8 * 1024 * 1024) return reject(new Error("Photo is too large. Please choose one under 8 MB."));
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var scale = Math.min(1, 520 / Math.max(img.width, img.height));
        var canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL("image/jpeg", 0.62));
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("That photo could not be read.")); };
      img.src = url;
    });
  }

  function bindTab() {
    Array.prototype.forEach.call(root.querySelectorAll("[data-act]"), function (btn) {
      btn.addEventListener("click", function () {
        var act = btn.getAttribute("data-act"), id = btn.getAttribute("data-id");
        var done = function (msg) { return function () { notice("success", msg); state.editing = null; render(); }; };
        var fail = function (err) { notice("error", err.message); render(); };
        if (act === "approve") mutate("vendor", "update", { id: id, status: "approved" }).then(done("Vendor approved. Their shop is now public.")).catch(fail);
        else if (act === "reject") mutate("vendor", "update", { id: id, status: "rejected" }).then(done("Vendor rejected.")).catch(fail);
        else if (act === "suspend") mutate("vendor", "update", { id: id, status: "suspended" }).then(done("Vendor suspended. Their shop is hidden.")).catch(fail);
        else if (act === "edit-vendor") { state.editing = { entity: "vendor", id: id }; render(); }
        else if (act === "edit-product") { state.editing = { entity: "product", id: id }; render(); }
        else if (act === "edit-combo") { state.editing = { entity: "combo", id: id }; render(); }
        else if (act.indexOf("delete-") === 0) {
          var entity = act.replace("delete-", "");
          if (confirm("Delete this " + entity + "? This cannot be undone.")) {
            mutate(entity, "delete", { id: id }).then(done(entity + " deleted.")).catch(fail);
          }
        }
      });
    });
    var cancel = document.getElementById("cancel-edit");
    if (cancel) cancel.addEventListener("click", function () { state.editing = null; render(); });

    var vendorForm = document.getElementById("vendor-form");
    if (vendorForm) vendorForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(vendorForm);
      var editing = state.editing && state.editing.entity === "vendor";
      var data = {
        name: String(fd.get("name") || "").trim(),
        location: String(fd.get("location") || "").trim(),
        whatsapp: String(fd.get("whatsapp") || "").trim(),
        deliveryAreas: String(fd.get("deliveryAreas") || "").trim(),
        tagline: String(fd.get("tagline") || "").trim(),
        cover: String(fd.get("cover") || "").trim(),
        description: String(fd.get("description") || "").trim()
      };
      if (isAdmin()) { data.status = String(fd.get("status") || "approved"); data.ownerEmail = String(fd.get("ownerEmail") || "").trim().toLowerCase(); }
      if (editing) data.id = state.editing.id;
      else { data.id = uid("vendor"); data.slug = slugify(data.name); data.photo = ""; data.image = ""; data.imageKey = ""; }
      mutate("vendor", editing ? "update" : "create", data)
        .then(function () { notice("success", "Vendor saved."); state.editing = null; render(); })
        .catch(function (err) { notice("error", err.message); render(); });
    });

    var productForm = document.getElementById("product-form");
    if (productForm) productForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(productForm);
      var editing = state.editing && state.editing.entity === "product";
      var existing = editing ? state.db.products.filter(function (p) { return String(p.id) === String(state.editing.id); })[0] : null;
      compressImage(fd.get("photo") && fd.get("photo").size ? fd.get("photo") : null).then(function (image) {
        var priceRaw = String(fd.get("price") || "").trim();
        var data = {
          name: String(fd.get("name") || "").trim(),
          category: String(fd.get("category") || "Other"),
          price: priceRaw === "" ? null : Number(priceRaw),
          vendorId: isAdmin() ? String(fd.get("vendorId")) : state.session.vendorId,
          image: image || (existing ? existing.image || "" : ""),
          imageKey: existing && !image ? existing.imageKey || "" : ""
        };
        if (editing) data.id = state.editing.id; else data.id = uid("product");
        return mutate("product", editing ? "update" : "create", data);
      }).then(function () { notice("success", "Product saved. It now shows in the shop."); state.editing = null; render(); })
        .catch(function (err) { notice("error", err.message); render(); });
    });

    var comboForm = document.getElementById("combo-form");
    if (comboForm) comboForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(comboForm);
      var items = fd.getAll("items").map(String);
      if (items.length < 2) { notice("error", "Tick at least 2 items for a combo."); render(); return; }
      var editing = state.editing && state.editing.entity === "combo";
      var existing = editing ? state.db.combos.filter(function (c) { return String(c.id) === String(state.editing.id); })[0] : null;
      var first = S.productById(state.db, items[0]);
      var comboPriceRaw = String(fd.get("price") || "").trim();
      var data = {
        name: String(fd.get("name") || "").trim(),
        description: String(fd.get("description") || "").trim(),
        price: comboPriceRaw === "" ? null : Number(comboPriceRaw),
        vendorId: isAdmin() ? String(fd.get("vendorId")) : state.session.vendorId,
        items: items,
        image: first && first.image ? first.image : (existing ? existing.image || "" : ""),
        imageKey: first && !first.image ? first.imageKey || "" : (existing ? existing.imageKey || "" : "")
      };
      if (editing) data.id = state.editing.id; else data.id = uid("combo");
      mutate("combo", editing ? "update" : "create", data)
        .then(function () { notice("success", "Combo saved."); state.editing = null; render(); })
        .catch(function (err) { notice("error", err.message); render(); });
    });
  }

  function renderWrongRole() {
    var adminSession = isAdmin();
    root.innerHTML = noticeHtml() +
      '<div class="notice error"><strong>' + (adminSession ? "Admin account." : "Vendor account.") + "</strong> " +
      (adminSession
        ? 'Admin tools live on the dedicated admin page. <a href="/admin">Open the admin page</a>.'
        : 'This page is locked to admins. Your shop tools are on the <a href="/dashboard.html">vendor dashboard</a>.') +
      '</div><p class="dashboard-foot-actions"><a class="btn btn-wa" href="' + (adminSession ? "/admin" : "/dashboard.html") + '">' +
      (adminSession ? "Open admin page" : "Open vendor dashboard") + '</a> ' +
      '<button class="btn btn-ghost" id="logout-btn" type="button">Log out</button></p>';
    document.getElementById("logout-btn").addEventListener("click", logout);
  }
  function render() {
    if (!state.session) renderAuth();
    else if (ADMIN_PAGE !== isAdmin()) renderWrongRole();
    else renderDashboard();
  }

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
        loadLive().then(render).catch(function () { state.session = null; persistSession(); render(); });
      } else {
        state.session = null;
        render();
      }
    });
})();
