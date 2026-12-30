// Surprise!! update delivery for existing users.
// New visitors always get fresh HTML. Existing signed-in users may
// have a long-open tab or an in-app browser holding old HTML/assets,
// so this checks a tiny no-store version file on load, focus,
// visibility return, coming back online, and every 3 minutes.
// A newer version shows a one-tap refresh banner. Session and card
// draft live in localStorage, so refreshing loses neither.
(function () {
  "use strict";
  var meta = document.querySelector('meta[name="surprise-version"]');
  var current = meta ? meta.getAttribute("content") : "";
  if (!current) {
    var script = document.currentScript;
    var match = script && String(script.src || "").match(/[?&]v=([^&]+)/);
    current = match ? decodeURIComponent(match[1]) : "";
  }
  if (!current) return;
  var checking = false;
  var banner = null;

  function dismissed(version) {
    try { return sessionStorage.getItem("surprise_update_dismissed") === version; }
    catch (e) { return false; }
  }
  function showBanner(version) {
    if (banner || dismissed(version)) return;
    banner = document.createElement("div");
    banner.setAttribute("role", "status");
    banner.style.cssText = "position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));" +
      "z-index:300;max-width:560px;margin:0 auto;background:#2B1B2E;color:#FFFDF8;border-radius:18px;" +
      "padding:14px 16px;box-shadow:0 18px 50px rgba(0,0,0,.35);display:flex;gap:12px;align-items:center;" +
      "font-family:'DM Sans',system-ui,sans-serif";
    banner.innerHTML =
      '<span style="flex:1;line-height:1.4"><strong>New version available.</strong><br>' +
      '<small>Tap refresh to get the latest layout. Your login and draft stay saved.</small></span>' +
      '<button type="button" data-update-refresh style="border:0;border-radius:999px;padding:11px 18px;' +
      'background:#B54468;color:#fff;font:inherit;font-weight:700;cursor:pointer;min-height:44px">Refresh</button>' +
      '<button type="button" data-update-dismiss aria-label="Dismiss" style="border:0;background:transparent;' +
      'color:#FFFDF8;cursor:pointer;min-width:44px;min-height:44px">' + (window.SurpriseIcons ? window.SurpriseIcons.icon("x") : "Close") + '</button>';
    document.body.appendChild(banner);
    banner.querySelector("[data-update-refresh]").addEventListener("click", function () {
      // Let pages persist any unsaved draft before reloading.
      try { window.dispatchEvent(new Event("surprise-preserve-draft")); } catch (e) {}
      var url = new URL(location.href);
      url.searchParams.set("_v", version + "-" + Date.now());
      location.replace(url.toString());
    });
    banner.querySelector("[data-update-dismiss]").addEventListener("click", function () {
      try { sessionStorage.setItem("surprise_update_dismissed", version); } catch (e) {}
      banner.remove();
      banner = null;
    });
  }
  function check() {
    if (checking || document.hidden) return Promise.resolve(false);
    checking = true;
    return fetch("/version.json?t=" + Date.now(), {
      cache: "no-store",
      headers: { Accept: "application/json" }
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (body) {
        if (body && body.version && body.version !== current) {
          showBanner(String(body.version));
          return true;
        }
        return false;
      })
      .catch(function () { return false; })
      .then(function (found) { checking = false; return found; });
  }
  window.SurpriseUpdateCheck = { check: check, current: current };
  setTimeout(check, 6000);
  setInterval(check, 10 * 60 * 1000);
  window.addEventListener("focus", check);
  window.addEventListener("online", check);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) check();
  });
})();
