// Surprise!! Cloudflare Turnstile helper (feature-flagged).
// Included ONLY in the dashboard and card-auth bundles, never
// site-wide. It asks /api/config for the public site key: with no
// TURNSTILE_SITE_KEY set it renders nothing, loads no third-party
// script, and every auth form submits exactly as before. With a
// key set, the Turnstile script loads lazily on the auth page and
// a light-theme widget appears in each auth form.
(function () {
  "use strict";
  var configPromise = null;
  var scriptPromise = null;
  var states = new Map(); // form -> { token, widgetId, container }

  function loadConfig() {
    if (!configPromise) {
      configPromise = fetch("/api/config", { headers: { Accept: "application/json" } })
        .then(function (r) { return r.ok ? r.json() : {}; })
        .then(function (body) { return (body && body.turnstileSiteKey) || ""; })
        .catch(function () { return ""; });
    }
    return configPromise;
  }

  function loadScript() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (!scriptPromise) {
      scriptPromise = new Promise(function (resolve, reject) {
        var s = document.createElement("script");
        s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        s.async = true;
        s.defer = true;
        s.onload = function () { resolve(window.turnstile); };
        s.onerror = function () { scriptPromise = null; reject(new Error("captcha load")); };
        document.head.appendChild(s);
      });
    }
    return scriptPromise;
  }

  // Render a widget into this form when CAPTCHA is configured.
  // Safe to call repeatedly and on re-rendered forms.
  function attach(form) {
    if (!form || states.has(form)) return Promise.resolve(false);
    var state = { token: "", widgetId: null, container: null, configured: false };
    states.set(form, state);
    return loadConfig().then(function (siteKey) {
      if (!siteKey || !document.contains(form)) return false;
      state.configured = true;
      return loadScript().then(function (turnstile) {
        if (!turnstile || !document.contains(form)) return false;
        var container = document.createElement("div");
        container.className = "surprise-captcha";
        container.style.cssText = "margin:14px 0;max-width:100%;overflow:hidden";
        var submit = form.querySelector('button[type="submit"]');
        if (submit) form.insertBefore(container, submit);
        else form.appendChild(container);
        state.container = container;
        state.widgetId = turnstile.render(container, {
          sitekey: siteKey,
          theme: "light",
          size: "flexible",
          callback: function (token) { state.token = token || ""; },
          "expired-callback": function () { state.token = ""; },
          "error-callback": function () { state.token = ""; }
        });
        return true;
      }).catch(function () {
        // Script blocked/offline: leave configured=true so submit
        // asks the user to retry instead of failing at Supabase.
        return false;
      });
    });
  }

  // Resolve the token to send as captchaToken. "" when CAPTCHA is
  // not configured (submit exactly as today). Throws a clear,
  // user-facing message only when configured but not completed.
  function tokenFor(form) {
    return attach(form).then(function () {
      var state = states.get(form);
      if (!state || !state.configured) return "";
      if (!state.token) {
        throw new Error("Please complete the security check above, then try again. If it does not load, check your connection and refresh.");
      }
      return state.token;
    });
  }

  // Turnstile tokens are single-use: reset after every attempt.
  function reset(form) {
    var state = states.get(form);
    if (!state) return;
    state.token = "";
    if (window.turnstile && state.widgetId !== null && state.widgetId !== undefined) {
      try { window.turnstile.reset(state.widgetId); } catch (e) { /* widget gone after re-render */ }
    }
  }

  window.SurpriseCaptcha = { attach: attach, tokenFor: tokenFor, reset: reset };
})();
