// Surprise!! password reset landing page.
// Supabase recovery emails land here in one of three shapes:
//   #access_token=...&refresh_token=...&type=recovery   (implicit)
//   ?token_hash=...&type=recovery                        (OTP verify)
//   ?code=...                                            (PKCE)
// The token is captured, scrubbed from the address bar, and sent to
// our API, which verifies it server-side before changing anything.
(function () {
  "use strict";

  function parseParams(text) {
    var out = {};
    String(text || "").replace(/^[#?]/, "").split("&").forEach(function (pair) {
      if (!pair) return;
      var i = pair.indexOf("=");
      var key = decodeURIComponent(i === -1 ? pair : pair.slice(0, i));
      var value = i === -1 ? "" : decodeURIComponent(pair.slice(i + 1).replace(/\+/g, " "));
      out[key] = value;
    });
    return out;
  }

  var hash = parseParams(location.hash);
  var query = parseParams(location.search);
  var recovery = {
    accessToken: hash.access_token || query.access_token || "",
    tokenHash: query.token_hash || hash.token_hash || "",
    code: query.code || ""
  };
  var linkError = hash.error_description || query.error_description || hash.error || query.error || "";

  // Never leave a live token sitting in the address bar / history.
  if (location.hash || location.search) {
    try { history.replaceState(null, "", location.pathname); } catch (e) { /* older browser */ }
  }

  function $(id) { return document.getElementById(id); }
  function show(id, text) {
    var el = $(id);
    if (!el) return;
    if (text !== undefined) el.textContent = text;
    el.hidden = !text && text !== undefined ? true : false;
    if (text === undefined) el.hidden = false;
  }
  function hide(id) { var el = $(id); if (el) el.hidden = true; }

  function post(payload) {
    return fetch("/api/card-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok) {
          var err = new Error(body.error || "Something went wrong. Please try again.");
          err.code = body.code || "";
          throw err;
        }
        return body;
      });
    });
  }

  function showRequest(note) {
    hide("reset-form");
    hide("reset-success");
    if (note) $("request-note").textContent = note;
    show("request-form");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var hasToken = Boolean(recovery.accessToken || recovery.tokenHash || recovery.code);
    if (hasToken && !linkError) {
      show("reset-form");
      var first = $("reset-password");
      if (first) setTimeout(function () { first.focus(); }, 50);
    } else {
      showRequest(linkError
        ? "That reset link has expired or was already used. Enter your email and we will send a fresh one."
        : "Enter your account email and we will send you a link to choose a new password.");
    }

    $("reset-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var password = $("reset-password").value;
      var confirm = $("reset-confirm").value;
      hide("reset-error");
      if (password.length < 8) return show("reset-error", "Password must be at least 8 characters.");
      if (password !== confirm) return show("reset-error", "The two passwords do not match.");
      var btn = $("reset-submit");
      btn.disabled = true;
      btn.textContent = "Updating…";
      post({
        action: "reset-password",
        accessToken: recovery.accessToken,
        tokenHash: recovery.tokenHash,
        code: recovery.code,
        password: password,
        confirmPassword: confirm
      }).then(function () {
        recovery = { accessToken: "", tokenHash: "", code: "" };
        hide("reset-form");
        hide("request-form");
        show("reset-success");
      }).catch(function (err) {
        if (err.code === "reset_expired") {
          showRequest("That reset link has expired or was already used. Enter your email and we will send a fresh one.");
        } else {
          show("reset-error", err.message);
        }
      }).then(function () {
        btn.disabled = false;
        btn.textContent = "Update password";
      });
    });

    $("request-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var email = $("request-email").value.trim();
      hide("request-error");
      hide("request-ok");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        return show("request-error", "Enter a valid email address.");
      }
      var btn = $("request-submit");
      btn.disabled = true;
      btn.textContent = "Sending…";
      post({ action: "request-reset", email: email }).then(function (body) {
        show("request-ok", body.message ||
          "If an account exists for that email, a password reset link is on its way. Check your inbox and spam folder.");
      }).catch(function (err) {
        show("request-error", err.message);
      }).then(function () {
        btn.disabled = false;
        btn.textContent = "Send reset link";
      });
    });
  });
})();
