// Surprise!! real-icon system: one consistent inline SVG set.
// Stroke icons, currentColor, no emoji glyphs in the UI.
// Stored card motifs / reactions are IDs; legacy emoji values from
// older cards are mapped to IDs here (written as unicode escapes so
// no literal emoji remains in source).
(function (root) {
  "use strict";

  var PATHS = {
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8H7.5a2.5 2.5 0 1 1 2.5-2.5c1.2 0 2 1.2 2 2.5zm0 0h4.5a2.5 2.5 0 1 0-2.5-2.5c-1.2 0-2 1.2-2 2.5z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    inbox: '<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14l2 8v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5z"/>',
    fireworks: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/><circle cx="12" cy="12" r="2.2"/>',
    tree: '<path d="M12 3l5 6h-3l4 5H6l4-5H7z"/><path d="M12 14v7M9 21h6"/>',
    cake: '<path d="M4 21h16M5 21v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6"/><path d="M5 17c2 1.4 4 1.4 6 0s4-1.4 6 0 1.4.8 2 .4M9 13V9M15 13V9M12 13V8"/><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="12" cy="6" r="1"/>',
    hearts: '<path d="M10.5 19.5 4 13a4.2 4.2 0 0 1 6-5.4l.5.5.5-.5a4.2 4.2 0 0 1 6 5.4l-6.5 6.5z"/><path d="M17.5 4.5c.8-1 2.6-.8 3.2.4.5 1-.1 2.2-1 3l-2.2 1.9-2.2-1.9c-.9-.8-1.5-2-1-3 .6-1.2 2.4-1.4 3.2-.4z"/>',
    heart: '<path d="M12 20.5 4.7 13.2a4.9 4.9 0 0 1 6.9-6.9l.4.4.4-.4a4.9 4.9 0 0 1 6.9 6.9z"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H4a3 3 0 0 0 3.2 5M17 5h3a3 3 0 0 1-3.2 5M12 14v3M8.5 21h7M10 17h4l.7 4H9.3z"/>',
    pray: '<path d="M12 3c1.8 2.2 2.7 4.6 2.7 7.2 0 1.6-.4 3-1.2 4.3L12 21l-1.5-6.5C9.7 13.2 9.3 11.8 9.3 10.2 9.3 7.6 10.2 5.2 12 3z"/><path d="M7.5 8.5C5.6 10.2 4.5 12.4 4.5 15c0 2.5 1.7 4.5 4 5l1.8.3M16.5 8.5c1.9 1.7 3 3.9 3 6.5 0 2.5-1.7 4.5-4 5l-1.8.3"/>',
    party: '<path d="M5 21 10 8l6 4-7 9z"/><path d="M10 8c-1-2 .5-4.5 3-4.5M14 5.5c1.5-1.8 4-1.5 5 .5M17.5 10c2-.8 3.8.4 4 2.2M7 14.5l5.5 3.7"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/>',
    users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.8 20c.9-3.2 3.2-4.8 6.2-4.8s5.3 1.6 6.2 4.8"/><path d="M15.5 5.4a3.5 3.5 0 0 1 0 6.2M17.8 15.5c1.8.7 3 2.1 3.6 4.5"/>',
    camera: '<path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    sparkles: '<path d="M10 3l1.7 4.8L16.5 9.5l-4.8 1.7L10 16l-1.7-4.8L3.5 9.5l4.8-1.7z"/><path d="M18 14l.9 2.6 2.6.9-2.6.9L18 21l-.9-2.6-2.6-.9 2.6-.9zM18.5 3l.6 1.9 1.9.6-1.9.6-.6 1.9-.6-1.9-1.9-.6 1.9-.6z"/>',
    sparkle: '<path d="M12 3l2 6 6 3-6 3-2 6-2-6-6-3 6-3z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1.4"/>',
    unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.8-1.2"/><circle cx="12" cy="16" r="1.4"/>',
    check: '<path d="m4.5 12.5 5 5L19.5 6.5"/>',
    "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16.5 9"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17.5h.01M12 17.5h.01"/>',
    pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
    message: '<path d="M21 12a8 8 0 0 1-8 8H4l2.2-2.9A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    pen: '<path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1 1-4z"/><path d="m14.5 6.5 3 3"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-.8-.6-1.3-.6-2.1 0-.9.7-1.6 1.7-1.6H17a4 4 0 0 0 4-4c0-4.7-4-8.6-9-8.6z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="10.5" r="1"/>',
    "arrow-right": '<path d="M4 12h15M13 6l6 6-6 6"/>',
    download: '<path d="M12 4v11M7 10.5 12 15.5l5-5M4 20h16"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M12 3l-2.5 2.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5"/>',
    candle: '<path d="M12 3c1.4 1.6 2 2.8 2 4a2 2 0 1 1-4 0c0-1.2.6-2.4 2-4z"/><path d="M9 11h6v9H9zM6 21h12M12 9v2"/>',
    ribbon: '<path d="M12 10 5.5 5.5A2.8 2.8 0 1 0 5.5 12L12 10zm0 0 6.5-4.5A2.8 2.8 0 1 1 18.5 12L12 10z"/><circle cx="12" cy="10" r="2"/><path d="m10.5 11.5-2 8 3.5-2 3.5 2-2-8"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>',
    balloon: '<path d="M12 3a6 7 0 0 1 6 7c0 4-3.4 6.4-6 6.4S6 14 6 10a6 7 0 0 1 6-7z"/><path d="m10.8 16.4 1.2 1.6 1.2-1.6M12 18c0 1.5-1.5 1.5-1.5 3"/>',
    cheers: '<path d="M6 3h5l-.6 6.2A2.6 2.6 0 0 1 5.2 9zM13 3h5l-.8 6A2.6 2.6 0 0 1 12.4 9.2z"/><path d="M7.5 12v6M16 12v6M5 21h5M13.5 21h5"/>',
    rose: '<path d="M12 11a4 4 0 1 1 4-4 3 3 0 1 1-3 3 2 2 0 1 0 2-2"/><path d="M12 11v10M12 16c-2.5.2-4.2-1-5-3.5 2.5-.2 4.2 1 5 3.5zm0 2c2.5.2 4.2-1 5-3.5-2.5-.2-4.2 1-5 3.5z"/>',
    ring: '<circle cx="12" cy="15" r="6"/><path d="m8.5 6 1.8-2.5h3.4L15.5 6 12 9.5zM8.5 6h7"/>',
    cupcake: '<path d="M6 12h12l-1.6 9H7.6z"/><path d="M7 12a3.5 3.5 0 0 1 .6-6.9A4.5 4.5 0 0 1 12 3a4.5 4.5 0 0 1 4.4 2.1A3.5 3.5 0 0 1 17 12M9.5 12l.8 9M14.5 12l-.8 9"/>',
    handshake: '<path d="m8 12 3.2 3.2a2 2 0 0 0 2.8 0L17 12"/><path d="M3 8.5 8 5l4 3 4-3 5 3.5-4 5-2.5-1.8M3 8.5l4.5 6a2 2 0 0 0 2.8.3L12 13.5"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>',
    home: '<path d="m3.5 11 8.5-7.5L20.5 11"/><path d="M5.5 9.5V21h13V9.5M9.5 21v-6h5v6"/>',
    tie: '<path d="m9 4 3 3 3-3-1.5 5L15 20l-3 1.5L9 20l1.5-11z"/><path d="M9 4h6"/>',
    crown: '<path d="m3.5 18-1-10 5.5 4L12 5l4 7 5.5-4-1 10z"/><path d="M4.5 21h15"/>',
    sprout: '<path d="M12 21v-8"/><path d="M12 13C12 9.5 9.5 7 5.5 7c0 4 2.5 6.5 6.5 6zm0-2c0-3.5 2.5-6 6.5-6 0 4-2.5 6.5-6.5 6z"/>',
    flower: '<circle cx="12" cy="12" r="2.4"/><path d="M12 9.6c-2-1.8-2-5 0-6.6 2 1.6 2 4.8 0 6.6zm2.1 1.2c.5-2.6 3-4.4 5.4-3.8-.3 2.6-2.7 4.5-5.4 3.8zm-.6 2.5c2.4-1.1 5.2 0 6.2 2.4-2.4 1.1-5.2 0-6.2-2.4zm-2.5.6c1.8 2 1.5 5-.6 6.6-1.8-1.9-1.5-5 .6-6.6zm-1.2-2.1c-.5 2.6-3 4.4-5.4 3.8.3-2.6 2.7-4.5 5.4-3.8zm.6-2.5c-2.4 1.1-5.2 0-6.2-2.4 2.4-1.1 5.2 0 6.2 2.4z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    dove: '<path d="M4 16c5 .5 9-1.5 11.5-6L20 5.5l-1 4.5c.8.3 1.5 1 1.8 2L18 12.5c-.7 4.5-4.5 7.5-9.5 7.5L4 21l2-3.5z"/><circle cx="16.8" cy="8.2" r=".6"/>',
    briefcase: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3v2M3 13h18"/>',
    laptop: '<rect x="5" y="4.5" width="14" height="11" rx="1.5"/><path d="M3 19.5h18l-1.5-4h-15z"/>',
    graduation: '<path d="m12 5 10 4.5L12 14 2 9.5z"/><path d="M6.5 11.5V17c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-5.5M22 9.5V16"/>',
    church: '<path d="M12 3v4M10 5h4"/><path d="M6 21v-8l6-4 6 4v8M4 21h16M10 21v-4a2 2 0 0 1 4 0v4"/>',
    book: '<path d="M5 4a2 2 0 0 1 2-2h13v18H7a2 2 0 0 0-2 2z"/><path d="M5 18a2 2 0 0 1 2-2h13"/>',
    building: '<path d="M5 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h18M16 10h3a2 2 0 0 1 2 2v9"/><path d="M8.5 7h.01M12 7h.01M8.5 11h.01M12 11h.01M8.5 15h.01M12 15h.01"/>',
    hands: '<path d="M7 11.5c-2 1-3.5 3-3.5 5.5 0 2.2 1.8 4 4 4h1M17 11.5c2 1 3.5 3 3.5 5.5 0 2.2-1.8 4-4 4h-1"/><path d="M12 15.5 8.8 12a2.6 2.6 0 0 1 3.2-3.6 2.6 2.6 0 0 1 3.2 3.6z"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="m12 8 3 2.2-1.1 3.6h-3.8L9 10.2zM12 3v5M20.5 8.5 15 10.2M18 18.5l-4.1-4.7M6 18.5l4.1-4.7M3.5 8.5 9 10.2"/>',
    chart: '<path d="M4 4v16h16"/><path d="m7 15 4-5 3 3 5-7"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2M9 9.5h.01M15 9.5h.01"/>',
    laugh: '<circle cx="12" cy="12" r="9"/><path d="M7.5 14c1.2 2.3 2.7 3.4 4.5 3.4S15.3 16.3 16.5 14zM8 9.8c.7-.8 1.7-.8 2.4 0M13.6 9.8c.7-.8 1.7-.8 2.4 0"/>',
    touched: '<circle cx="12" cy="12" r="9"/><path d="M8.5 15c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8M9 10h.01M15 10h.01"/><path d="M18.6 13.2c.9 1.2 1.4 2.1 1.4 2.9a1.5 1.5 0 1 1-3 0c0-.8.5-1.7 1.6-2.9z"/>',
    cap: '<path d="M4 16a8 8 0 0 1 16 0"/><path d="M2.5 16h19M12 8V5.5M9.5 5.5h5"/>',
    bath: '<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M6 12V6a3 3 0 0 1 6 0M7 21l1-2M17 21l-1-2"/>',
    suitcase: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2M9 8v12M15 8v12"/>',
    candy: '<circle cx="12" cy="12" r="4.5"/><path d="m8.5 9-5-2.5 1.5 3.5L3.5 13l5-1M15.5 9l5-2.5L19 10l1.5 3-5-1M10 10.5c1.3 1 2.7 1 4 0"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
    store: '<path d="M4 10v10h16V10M3 6l1.5-3h15L21 6c0 2-1.5 3.5-3.5 3.5S14 8 12 8s-3.5 1.5-5.5 1.5S3 8 3 6zM9 20v-6h6v6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
    bouquet: '<circle cx="8" cy="7" r="3"/><circle cx="16" cy="7" r="3"/><circle cx="12" cy="4.5" r="2.6"/><path d="m8.5 9.5 3.5 6 3.5-6M8 16l4 5 4-5M8 16h8"/>'
  };

  var MOTIF_IDS = ["tree","snow","gift","sparkles","star","candle","ribbon","heart","fireworks","cake","hearts","trophy","pray","mail","flower","balloon","party","cheers","rose","ring","cupcake","sun","bouquet"];
  var LEGACY_MOTIFS = {};
  LEGACY_MOTIFS["\u{1F384}"] = "tree";
  LEGACY_MOTIFS["\u2744\uFE0F"] = "snow"; LEGACY_MOTIFS["\u2744"] = "snow";
  LEGACY_MOTIFS["\u{1F381}"] = "gift";
  LEGACY_MOTIFS["\u2728"] = "sparkles";
  LEGACY_MOTIFS["\u2B50"] = "star";
  LEGACY_MOTIFS["\u{1F56F}\uFE0F"] = "candle"; LEGACY_MOTIFS["\u{1F56F}"] = "candle";
  LEGACY_MOTIFS["\u{1F380}"] = "ribbon";
  LEGACY_MOTIFS["\u{1F9E1}"] = "heart"; LEGACY_MOTIFS["\u{1F90D}"] = "heart";
  LEGACY_MOTIFS["\u{1F386}"] = "fireworks"; LEGACY_MOTIFS["\u{1F387}"] = "fireworks";
  LEGACY_MOTIFS["\u{1F382}"] = "cake";
  LEGACY_MOTIFS["\u{1F49E}"] = "hearts"; LEGACY_MOTIFS["\u2764\uFE0F"] = "heart"; LEGACY_MOTIFS["\u2764"] = "heart";
  LEGACY_MOTIFS["\u{1F3C6}"] = "trophy";
  LEGACY_MOTIFS["\u{1F64F}"] = "pray";
  LEGACY_MOTIFS["\u{1F48C}"] = "mail";
  LEGACY_MOTIFS["\u{1F338}"] = "flower";
  LEGACY_MOTIFS["\u{1F388}"] = "balloon";
  LEGACY_MOTIFS["\u{1F389}"] = "party";
  LEGACY_MOTIFS["\u{1F942}"] = "cheers";
  LEGACY_MOTIFS["\u{1F339}"] = "rose";
  LEGACY_MOTIFS["\u{1F48D}"] = "ring";
  LEGACY_MOTIFS["\u{1F9C1}"] = "cupcake";
  LEGACY_MOTIFS["\u2600\uFE0F"] = "sun"; LEGACY_MOTIFS["\u2600"] = "sun";
  LEGACY_MOTIFS["\u{1F490}"] = "bouquet";

  var REACTION_IDS = ["love", "touched", "laugh", "pray"];
  var REACTION_ICONS = { love: "heart", touched: "touched", laugh: "laugh", pray: "pray" };
  var REACTION_LABELS = { love: "Love it", touched: "Touched", laugh: "Made me laugh", pray: "Thankful" };
  var LEGACY_REACTIONS = {};
  LEGACY_REACTIONS["\u2764\uFE0F"] = "love"; LEGACY_REACTIONS["\u2764"] = "love";
  LEGACY_REACTIONS["\u{1F979}"] = "touched";
  LEGACY_REACTIONS["\u{1F602}"] = "laugh";
  LEGACY_REACTIONS["\u{1F64F}"] = "pray";

  function normalizeMotif(value) {
    var v = String(value == null ? "" : value).trim();
    if (MOTIF_IDS.indexOf(v) !== -1) return v;
    return LEGACY_MOTIFS[v] || "gift";
  }
  function normalizeReaction(value) {
    var v = String(value == null ? "" : value).trim();
    if (REACTION_IDS.indexOf(v) !== -1) return v;
    return LEGACY_REACTIONS[v] || "";
  }
  function escAttr(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }
  function icon(name, options) {
    options = options || {};
    var key = PATHS[name] ? name : "sparkle";
    var cls = "s-icon" + (options.className ? " " + options.className : "");
    var label = options.label ? ' role="img" aria-label="' + escAttr(options.label) + '"' : ' aria-hidden="true" focusable="false"';
    return '<span class="' + escAttr(cls) + '"' + label + '><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + PATHS[key] + "</svg></span>";
  }
  function motifIcon(value, options) { return icon(normalizeMotif(value), options); }
  function reactionIcon(value, options) {
    var id = normalizeReaction(value);
    options = options || {};
    if (!options.label && id) options.label = REACTION_LABELS[id];
    return icon(id ? REACTION_ICONS[id] : "message", options);
  }
  function reactionLabel(value) {
    var id = normalizeReaction(value);
    return id ? REACTION_LABELS[id] : "";
  }
  function iconDataUri(name, color) {
    var key = PATHS[name] ? name : "sparkle";
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="' + (color || "#2B1B2E") + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + PATHS[key] + "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function hydrate(scope) {
    if (typeof document === "undefined") return;
    var rootEl = scope || document;
    Array.prototype.forEach.call(rootEl.querySelectorAll("[data-icon]"), function (el) {
      if (el.getAttribute("data-icon-done")) return;
      el.setAttribute("data-icon-done", "1");
      el.innerHTML = icon(el.getAttribute("data-icon"));
    });
    Array.prototype.forEach.call(rootEl.querySelectorAll("[data-motif-icon]"), function (el) {
      el.innerHTML = motifIcon(el.getAttribute("data-motif-icon"));
    });
  }

  var api = {
    icon: icon, motifIcon: motifIcon, reactionIcon: reactionIcon,
    normalizeMotif: normalizeMotif, normalizeReaction: normalizeReaction,
    reactionLabel: reactionLabel, iconDataUri: iconDataUri, hydrate: hydrate,
    MOTIF_IDS: MOTIF_IDS, REACTION_IDS: REACTION_IDS, PATHS: PATHS
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.SurpriseIcons = api;
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { hydrate(document); });
    else hydrate(document);
  }
})(typeof window !== "undefined" ? window : null);
