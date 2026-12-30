// Generates the served bundles from the readable source files.
// Run after editing any asset, and from bump-asset-version.sh:
//   node scripts/build-assets.js
// Pages load ONE css bundle + ONE deferred js bundle. The card
// message library is split per occasion so a visitor downloads only
// the occasion they open (recipient pages download none of it).
"use strict";
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => {
  fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true });
  fs.writeFileSync(path.join(root, f), s);
  console.log(f, s.length);
};

// Light, safe minify: strip comments and blank lines. Strings are
// untouched (no comment markers are removed inside them because we
// only drop whole-line // comments and /* */ blocks in CSS, where
// no data URIs exist).
function minCss(s) {
  return s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*\n\s*/g, "\n").trim() + "\n";
}
function minJs(s) {
  return s.split("\n").filter((l) => !/^\s*\/\//.test(l)).join("\n").replace(/\n{3,}/g, "\n\n");
}
const bundle = (files, min, sep) =>
  files.map((f) => "/* " + f + " */\n" + min(read(f))).join(sep || "\n");

// ---- Card library split ----
const cardsSource = read("assets/cards.js");
const start = cardsSource.indexOf("// __CARD_LIBRARY_START__");
const endMarker = "// __CARD_LIBRARY_END__";
const end = cardsSource.indexOf(endMarker);
if (start < 0 || end < 0) throw new Error("card library markers missing");
const loader = `// Message library loads per occasion (assets/card-data/<id>.js),
// so first paint never waits for all 1,808 messages.
  var LIBRARY = {};
  OCCASIONS.forEach(function (o) { LIBRARY[o.id] = {}; });
  var CARDS = LIBRARY;
  var occasionLoads = {};
  function ensureOccasion(id) {
    var occ = occasionById(id);
    if (LIBRARY[occ.id] && Object.keys(LIBRARY[occ.id]).length) return Promise.resolve(true);
    if (occasionLoads[occ.id]) return occasionLoads[occ.id];
    occasionLoads[occ.id] = new Promise(function (resolve, reject) {
      var meta = document.querySelector('meta[name="surprise-version"]');
      var v = meta ? meta.getAttribute("content") : "";
      var s = document.createElement("script");
      s.src = "/assets/card-data/" + occ.id + ".js" + (v ? "?v=" + encodeURIComponent(v) : "");
      s.onload = function () {
        var data = (window.__SurpriseCardData || {})[occ.id];
        if (data) { LIBRARY[occ.id] = data; resolve(true); }
        else { delete occasionLoads[occ.id]; reject(new Error("card data")); }
      };
      s.onerror = function () { delete occasionLoads[occ.id]; reject(new Error("card data")); };
      document.head.appendChild(s);
    });
    return occasionLoads[occ.id];
  }
  `;
write("assets/cards-core.js",
  minJs(cardsSource.slice(0, start) + loader + cardsSource.slice(end + endMarker.length)));

delete require.cache[require.resolve(path.join(root, "assets/cards.js"))];
const logic = require(path.join(root, "assets/cards.js"));
for (const occ of logic.OCCASIONS) {
  write("assets/card-data/" + occ.id + ".js",
    "(window.__SurpriseCardData=window.__SurpriseCardData||{})[" +
    JSON.stringify(occ.id) + "]=" + JSON.stringify(logic.CARDS[occ.id]) + ";\n");
}

// ---- CSS bundles ----
const CSS = {
  "assets/bundles/site.css": ["assets/site.css", "assets/icons.css", "assets/ux.css"],
  "assets/bundles/shuffle.css": ["assets/site.css", "assets/icons.css", "assets/shuffle.css", "assets/ux.css"],
  "assets/bundles/landing.css": ["assets/site.css", "assets/icons.css", "assets/landing.css", "assets/ux.css"],
  "assets/bundles/christmas.css": ["assets/site.css", "assets/icons.css", "assets/christmas.css", "assets/ux.css"],
  "assets/bundles/cards.css": ["assets/site.css", "assets/icons.css", "assets/shuffle.css", "assets/cards.css", "assets/ux.css"],
  "assets/bundles/send-card.css": ["assets/site.css", "assets/icons.css", "assets/shuffle.css", "assets/cards.css", "assets/send-card.css", "assets/ux.css"],
  "assets/bundles/card-view.css": ["assets/site.css", "assets/icons.css", "assets/cards.css", "assets/send-card.css", "assets/ux.css"]
};
for (const [out, files] of Object.entries(CSS)) write(out, bundle(files, minCss, "\n"));

// ---- JS bundles (deferred, in original execution order) ----
const TAIL = ["assets/update-check.js", "assets/ux.js"];
const JS = {
  "assets/bundles/shop.js": ["assets/icons.js", "data/seed.js", "assets/app.js", ...TAIL],
  "assets/bundles/shuffle.js": ["assets/icons.js", "data/seed.js", "assets/app.js", "assets/shuffle.js", ...TAIL],
  "assets/bundles/christmas.js": ["assets/icons.js", "data/seed.js", "assets/app.js", "assets/christmas.js", ...TAIL],
  "assets/bundles/landing.js": ["assets/icons.js", "assets/app.js", "assets/landing.js", ...TAIL],
  "assets/bundles/dashboard.js": ["assets/icons.js", "data/seed.js", "assets/app.js", "assets/dashboard.js", ...TAIL],
  "assets/bundles/reset.js": ["assets/icons.js", "data/seed.js", "assets/app.js", "assets/reset-password.js", ...TAIL],
  "assets/bundles/cards.js": ["assets/icons.js", "data/seed.js", "assets/app.js", "assets/card-auth.js", "assets/cards-core.js", "assets/my-cards.js", ...TAIL],
  "assets/bundles/send-card.js": ["assets/icons.js", "assets/app.js", "assets/cards-core.js", "assets/card-auth.js", "assets/send-card.js", "assets/my-cards.js", ...TAIL],
  "assets/bundles/card-view.js": ["assets/icons.js", "assets/cards-core.js", "assets/card-auth.js", "assets/card-view.js", ...TAIL]
};
for (const [out, files] of Object.entries(JS)) write(out, bundle(files, minJs, "\n;\n"));
console.log("bundles built");
