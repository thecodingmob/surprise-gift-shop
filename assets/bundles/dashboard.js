/* assets/icons.js */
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

;
/* data/seed.js */
window.SEED = {
  vendors: [
    {
      id: "licia-stores",
      slug: "licia-stores",
      name: "Licia Stores",
      location: "",
      whatsapp: "2349159464796",
      deliveryAreas: "",
      tagline: "Clothes, perfumes, bags and gift items for surprises",
      cover: "rose",
      description: "Clothes, bags, perfumes, teddies and gadgets for birthday and special-occasion gift combos. Browse the photos, pick a combo or single item, and order on WhatsApp.",
      photo: "",
      imageKey: "p34",
      status: "approved",
      ownerEmail: ""
    }
  ],
  products: [
    ["p01","Beaded charm bracelets","Jewellery & accessories"],
    ["p02","Stainless steel necklaces","Jewellery & accessories"],
    ["p03","Cross beanies","Clothes"],
    ["p04","Bow wide-leg jeans — light blue","Clothes"],
    ["p05","Bow wide-leg jeans — dark","Clothes"],
    ["p06","24K Pour Homme perfume 100ml","Perfumes & sprays"],
    ["p07","Afnan 9pm Rebel perfume 30ml","Perfumes & sprays"],
    ["p08","Mousuf body spray 200ml","Perfumes & sprays"],
    ["p09","Mousuf & Mousuf Wardi sprays","Perfumes & sprays"],
    ["p10","Fogg fragrance body sprays","Perfumes & sprays"],
    ["p11","Riggs London body sprays 250ml","Perfumes & sprays"],
    ["p12","Riggs London — Power, Voyage, Chief, The One","Perfumes & sprays"],
    ["p13","Dove anti-perspirant sprays","Perfumes & sprays"],
    ["p14","Nivea roll-ons — Men Fresh Active & Black & White","Perfumes & sprays"],
    ["p15","Nivea Black & White roll-ons","Perfumes & sprays"],
    ["p16","Tumblers with charms","Gadgets & lifestyle"],
    ["p17","Hello Kitty & glitter tumbler cups","Gadgets & lifestyle"],
    ["p18","Mini handheld fans","Gadgets & lifestyle"],
    ["p19","Mini fans — strawberry & carrot","Gadgets & lifestyle"],
    ["p20","Star patches","Gadgets & lifestyle"],
    ["p21","Turbo handheld fan with display","Gadgets & lifestyle"],
    ["p22","Menstrual heating belt","Gadgets & lifestyle"],
    ["p23","Ultra 3 smartwatch set with earbuds & 7 straps","Gadgets & lifestyle"],
    ["p24","Ring light with tripod & phone holder","Gadgets & lifestyle"],
    ["p25","Mea Culpa beanies","Clothes"],
    ["p26","Paisley head scarves","Clothes"],
    ["p27","Square chain sunglasses","Jewellery & accessories"],
    ["p28","That Girl beanies","Clothes"],
    ["p29","Foldable desk fans","Gadgets & lifestyle"],
    ["p30","Football jerseys","Clothes"],
    ["p31","Logo ringer crop tops","Clothes"],
    ["p32","Boxed quilted handbags","Bags & luggage"],
    ["p33","Giant brown teddy bear with scarf","Gifts & plush"],
    ["p34","I Love You teddy bears","Gifts & plush"],
    ["p35","Pink hard-shell luggage set with vanity case","Bags & luggage"],
    ["p36","Plain fitted crop tops","Clothes"],
    ["p37","Giant red teddy bear with bow","Gifts & plush"],
    ["p38","Giant panda plush","Gifts & plush"],
    ["p39","Fur-handle handbag & purse sets","Bags & luggage"],
    ["p40","Portable rechargeable blenders","Gadgets & lifestyle"],
    ["p41","Smart temperature-display vacuum flasks","Gadgets & lifestyle"],
    ["p42","Teddy bears — cream & pink with bows","Gifts & plush"],
    ["p43","Portable blenders with fruit","Gadgets & lifestyle"],
    ["p44","Red I Love You heart teddy bear","Gifts & plush"]
  ].map(function (row) {
    return {
      id: row[0],
      vendorId: "licia-stores",
      name: row[1],
      category: row[2],
      price: null,
      image: "",
      imageKey: row[0]
    };
  }),
  combos: [
    { id: "her-birthday-glow", vendorId: "licia-stores", name: "Her Birthday Glow", description: "A soft, pretty birthday surprise.", price: null, imageKey: "p34", image: "", items: ["p34","p32","p06","p01"] },
    { id: "soft-girl-surprise", vendorId: "licia-stores", name: "Soft Girl Surprise", description: "Cute, cosy and camera-ready.", price: null, imageKey: "p17", image: "", items: ["p36","p25","p17","p20"] },
    { id: "for-him", vendorId: "licia-stores", name: "For Him", description: "Sharp picks he will actually use.", price: null, imageKey: "p06", image: "", items: ["p06","p02","p41","p30"] },
    { id: "tech-lover", vendorId: "licia-stores", name: "Tech Lover", description: "For the gadget person in your life.", price: null, imageKey: "p23", image: "", items: ["p23","p24","p21"] },
    { id: "travel-ready", vendorId: "licia-stores", name: "Travel Ready", description: "Everything for her next trip.", price: null, imageKey: "p35", image: "", items: ["p35","p27","p41","p40"] },
    { id: "self-care-day", vendorId: "licia-stores", name: "Self-Care Day", description: "A gentle reset in a box.", price: null, imageKey: "p22", image: "", items: ["p22","p13","p15","p18"] },
    { id: "content-creator", vendorId: "licia-stores", name: "Content Creator", description: "Ring light, watch and main-character energy.", price: null, imageKey: "p24", image: "", items: ["p24","p23","p16","p27"] },
    { id: "big-love", vendorId: "licia-stores", name: "Big Love", description: "Go big or go home.", price: null, imageKey: "p37", image: "", items: ["p33","p39","p07"] },
    { id: "fresh-and-fit", vendorId: "licia-stores", name: "Fresh and Fit", description: "Smoothies, hydration and match day.", price: null, imageKey: "p43", image: "", items: ["p43","p41","p30","p10"] },
    { id: "sweet-and-simple", vendorId: "licia-stores", name: "Sweet and Simple", description: "Small, sweet and thoughtful.", price: null, imageKey: "p42", image: "", items: ["p42","p09","p01","p28"] }
  ]
};

;
/* assets/app.js */
(function () {
  "use strict";
  var DEFAULT_WA = "2349159464796";
  var VENDOR_GREETING = "Hello, I found you on Surprise!!";
  var DEMO_KEY = "surprise_demo_db_v2";
  var ASSET_V = (document.querySelector('meta[name="surprise-version"]') || {}).content || "";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function imgSrc(item) {
    if (!item) return "";
    if (item.image) return item.image;
    if (item.imageUrl) return item.imageUrl;
    if (item.imageKey && /^p\d+$/.test(item.imageKey)) return "/assets/product-thumbs/" + item.imageKey + ".svg";
    if (item.photo) return item.photo;
    return "";
  }
  function cardImg(item, alt, opts) {
    opts = opts || {};
    var src = imgSrc(item);
    var priority = opts.priority
      ? ' loading="eager" fetchpriority="high"'
      : ' loading="lazy"';
    var attrs = ' alt="' + esc(alt) + '"' + priority + ' decoding="async"';
    if (src.indexOf("/api/product-image") === 0) {
      var enc = encodeURIComponent(src);
      var small = "/_vercel/image?url=" + enc + "&w=384&q=72";
      var large = "/_vercel/image?url=" + enc + "&w=640&q=72";
      return '<img src="' + esc(large) + '" srcset="' + esc(small) + ' 384w, ' + esc(large) + ' 640w" ' +
        'sizes="(max-width: 640px) 92vw, 360px"' + attrs +
        ' onerror="this.onerror=null;this.removeAttribute(\'srcset\');this.src=\'' + esc(src) + '\'">';
    }
    return '<img src="' + esc(src) + '"' + attrs + ">";
  }
  function normalizeWa(number) {
    var digits = String(number || "").replace(/\D/g, "");
    if (digits.length === 11 && digits.charAt(0) === "0") digits = "234" + digits.slice(1);
    else if (digits.length === 10 && /^[789]/.test(digits)) digits = "234" + digits;
    return digits.length >= 11 && digits.length <= 15 && digits.charAt(0) !== "0" ? digits : "";
  }
  function waLink(number, message) {
    var digits = normalizeWa(number) || DEFAULT_WA;
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
  }
  function vendorWaNumber(vendor) {
    return normalizeWa(vendor && vendor.whatsapp) || DEFAULT_WA;
  }
  function vendorMessage(vendor, body) {
    return (vendor ? VENDOR_GREETING : "Hello Surprise!!") + " " + body;
  }
  function validPrice(value) {
    if (value === null || value === undefined || value === "") return null;
    var n = Number(value);
    return isFinite(n) && n > 0 ? n : null;
  }
  function formatNaira(amount) {
    return "₦" + Number(amount).toLocaleString("en-NG");
  }
  function priceLabel(product) {
    var p = validPrice(product && product.price);
    return p === null ? "Get price on WhatsApp" : formatNaira(p);
  }
  function itemsPrice(items) {
    if (!items || !items.length) return null;
    var total = 0;
    for (var i = 0; i < items.length; i++) {
      var p = validPrice(items[i] && items[i].price);
      if (p === null) return null;
      total += p;
    }
    return total;
  }
  function comboPrice(data, combo) {
    var explicit = validPrice(combo && combo.price);
    if (explicit !== null) return explicit;
    var ids = (combo && combo.items) || [];
    if (!ids.length) return null;
    var items = ids.map(function (id) { return productById(data, id); });
    if (items.some(function (p) { return !p; })) return null;
    return itemsPrice(items);
  }
  function comboPriceLabel(data, combo) {
    var p = comboPrice(data, combo);
    return p === null ? "Get price on WhatsApp" : formatNaira(p);
  }
  function itemsPriceLabel(items) {
    var p = itemsPrice(items);
    return p === null ? "Get price on WhatsApp" : formatNaira(p);
  }
  function priceLine(price) {
    var p = validPrice(price);
    return p === null
      ? " Please send me the price and delivery details."
      : "\nPrice: NGN " + Number(p).toLocaleString("en-NG") + ". Please confirm delivery details.";
  }
  function vendorById(data, id) {
    return (data.vendors || []).filter(function (v) { return String(v.id) === String(id); })[0] || null;
  }
  function productById(data, id) {
    return (data.products || []).filter(function (p) { return String(p.id) === String(id); })[0] || null;
  }
  function approvedVendors(data) {
    return (data.vendors || []).filter(function (v) { return v.status === "approved"; });
  }
  function publicData(data) {
    var ok = {};
    approvedVendors(data).forEach(function (v) { ok[String(v.id)] = true; });
    return {
      vendors: approvedVendors(data),
      products: (data.products || []).filter(function (p) { return ok[String(p.vendorId)]; }),
      combos: (data.combos || []).filter(function (c) { return ok[String(c.vendorId)]; })
    };
  }

  var cache = null;
  var DATA_CACHE_KEY = "surprise_public_data_v1";
  var DATA_CACHE_TTL = 5 * 60 * 1000;
  var DATA_REVALIDATE_AFTER = 15 * 1000;
  function demoDb() {
    try {
      var raw = localStorage.getItem(DEMO_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function cachedPublicData() {
    try {
      var raw = localStorage.getItem(DATA_CACHE_KEY) || sessionStorage.getItem(DATA_CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.at || Date.now() - parsed.at > DATA_CACHE_TTL) return null;
      return parsed.data ? parsed : null;
    } catch (e) { return null; }
  }
  function clearPublicDataCache() {
    cache = null;
    try { localStorage.removeItem(DATA_CACHE_KEY); } catch (e) {}
    try { sessionStorage.removeItem(DATA_CACHE_KEY); } catch (e) {}
  }
  function storePublicData(data) {
    cache = publicData(data || { vendors: [], products: [], combos: [] });
    try {
      localStorage.setItem(DATA_CACHE_KEY, JSON.stringify({ at: Date.now(), data: cache }));
    } catch (e) { /* private mode / quota */ }
    return cache;
  }
  function fetchPublicData(fresh) {
    var url = fresh ? "/api/data?fresh=" + Date.now() : "/api/data";
    function fallback() {
      if (cache && cache.vendors && cache.vendors.length) return cache;
      var sessionCached = cachedPublicData();
      if (sessionCached && sessionCached.data.vendors && sessionCached.data.vendors.length) {
        cache = sessionCached.data;
        return cache;
      }
      var demo = demoDb();
      return publicData(demo && demo.vendors ? demo : window.SEED);
    }
    function attempt(n) {
      var ctrl = ("AbortController" in window) ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 12000) : null;
      return fetch(url, { headers: { Accept: "application/json" }, cache: fresh ? "no-store" : "default",
        signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { if (timer) clearTimeout(timer); if (!r.ok) throw new Error("data"); return r.json(); })
        .catch(function (err) {
          if (timer) clearTimeout(timer);
          if (n < 1) return attempt(n + 1);
          throw err;
        });
    }
    function handleLive(live) {
      window.SURPRISE_CONFIGURED = !!(live && live.configured);
      if (live && live.configured && live.vendors && live.vendors.length &&
          ((live.products && live.products.length) || (live.combos && live.combos.length))) {
        return storePublicData(live);
      }
      return fallback();
    }
    if (!fresh && window.__surpriseDataEarly) {
      var early = window.__surpriseDataEarly;
      window.__surpriseDataEarly = null;
      return early.then(handleLive, function () {
        return attempt(0).then(handleLive).catch(function () { return fallback(); });
      });
    }
    return attempt(0).then(handleLive).catch(function () { return fallback(); });
  }
  function loadData(options) {
    options = options || {};
    var forceFresh = options.fresh || /[?&]fresh=/.test(location.search);
    if (cache && !forceFresh) return Promise.resolve(cache);
    var sessionCached = forceFresh ? null : cachedPublicData();
    if (sessionCached) {
      cache = sessionCached.data;
      if (Date.now() - sessionCached.at > DATA_REVALIDATE_AFTER) {
        var before = JSON.stringify(cache);
        fetchPublicData(false).then(function (freshData) {
          if (JSON.stringify(freshData) !== before && options.onUpdate) options.onUpdate(freshData);
        }).catch(function () {});
      }
      return Promise.resolve(cache);
    }
    return fetchPublicData(forceFresh);
  }

  var NAV = [
    ["index.html", "Home"], ["combos.html", "Combos"], ["shuffle.html", "Shuffle"], ["cards.html", "Cards"], ["shop.html", "Shop"],
    ["vendors.html", "Vendors"]
  ];
  var NAV_MORE = [
    ["send-card.html?occasion=new-year", "New Year", "fireworks"], ["landing.html", "Why Surprise!!", "sparkles"],
    ["how-it-works.html", "How it works", "compass"], ["dashboard.html", "Vendor dashboard", "store"]
  ];
  var NAV_ALL = NAV.concat(NAV_MORE);
  function currentPage() {
    var path = location.pathname.split("/").pop() || "index.html";
    if (location.pathname.indexOf("/vendors/") === 0) return "vendor.html";
    if (path === "landing") return "landing.html";
    if (path === "shuffle") return "shuffle.html";
    if (["send-card","send-card.html"].indexOf(path) !== -1) return "send-card.html";
    if (path === "cards") return "cards.html";
    if (path === "admin") return "admin.html";
    if (path === "reset-password") return "reset-password.html";
    if (path.indexOf("c/") === 0 || path === "card-view.html") return "card-view.html";
    return path;
  }
  function renderChrome() {
    var page = currentPage();
    var links = NAV.map(function (item) {
      return '<a href="/' + item[0] + '"' + ((item[0] === page || (page === "vendor.html" && item[0] === "vendors.html") || (page === "send-card.html" && item[0] === "cards.html")) ? ' class="active"' : "") + ">" + item[1] + "</a>";
    }).join("") +
      '<span class="nav-more"><button class="nav-more-btn" type="button" aria-expanded="false" aria-haspopup="true">More' +
      window.SurpriseIcons.icon("chevron-down") + '</button><span class="nav-submenu" role="menu">' +
      NAV_MORE.map(function (item) {
        return '<a role="menuitem" href="/' + item[0] + '"' + (item[0] === page ? ' class="active"' : "") + ">" +
          window.SurpriseIcons.icon(item[2]) + item[1] + "</a>";
      }).join("") + "</span></span>";
    var header = document.getElementById("site-header");
    if (header) {
      header.innerHTML =
        '<div class="wrap nav"><a class="logo" href="/index.html" aria-label="Surprise!! home"><img class="logo-img header-logo" src="/assets/logo-icon.svg?v=' + ASSET_V + '" alt="Surprise!!" width="28" height="40"></a>' +
        '<button class="menu-btn" id="menu-btn" aria-expanded="false" aria-label="Open menu">Menu</button>' +
        '<nav class="nav-links" id="nav-links">' + links + "</nav></div>";
      var btn = document.getElementById("menu-btn");
      var nav = document.getElementById("nav-links");
      btn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    var isHomePage = page === "index.html";
    var isCardPage = ["cards.html", "send-card.html", "card-view.html"].indexOf(page) !== -1;
    var isManagePage = page === "dashboard.html" || page === "admin.html";
    var isResetPage = page === "reset-password.html";
    var isVendorProfile = page === "vendor.html";
    var footer = document.getElementById("site-footer");
    if (footer && isCardPage) {
      footer.innerHTML =
        '<div class="wrap footer-grid">' +
        '<div><a class="logo" href="/index.html" aria-label="Surprise!! home"><img class="logo-img footer-logo" src="/assets/logo-horizontal.svg?v=' + ASSET_V + '" alt="Surprise!!" width="170" height="75" loading="lazy" decoding="async"></a>' +
        "<p>" + window.SurpriseIcons.icon("mail") + "Free cards. " + window.SurpriseIcons.icon("gift") + "Gift optional.</p></div>" +
        "<div><h3>Explore</h3>" + NAV_ALL.map(function (i) { return '<a href="/' + i[0] + '">' + i[1] + "</a>"; }).join("") + "</div>" +
        "<div><h3>Free cards</h3>" +
        '<a href="/cards">All cards</a><a href="/send-card?occasion=new-year">' + window.SurpriseIcons.icon("fireworks") + 'New Year</a><a href="/send-card?occasion=birthday">' + window.SurpriseIcons.icon("cake") + 'Birthday</a><a href="/cards#replies-inbox">' + window.SurpriseIcons.icon("inbox") + 'Replies</a></div>' +
        "<div><h3>" + window.SurpriseIcons.icon("gift") + "Optional gift</h3><p>Paid to vendor.</p>" +
        '<a class="btn btn-rose btn-small" href="/shuffle.html">Send a surprise</a></div>' +
        "</div>";
    } else if (footer && isManagePage) {
      footer.innerHTML =
        '<div class="wrap footer-grid">' +
        '<div><a class="logo" href="/index.html" aria-label="Surprise!! home"><img class="logo-img footer-logo" src="/assets/logo-horizontal.svg?v=' + ASSET_V + '" alt="Surprise!!" width="170" height="75" loading="lazy" decoding="async"></a>' +
        "<p>Your shop, products and prices in one place.</p></div>" +
        "<div><h3>Explore</h3>" + NAV_ALL.map(function (i) { return '<a href="/' + i[0] + '">' + i[1] + "</a>"; }).join("") + "</div>" +
        "<div><h3>Your shop</h3><p>Fresh prices and photos help gifters order with confidence.</p>" +
        '<a href="/vendors.html">View vendor pages</a><a href="/how-it-works.html">How it works</a></div>' +
        "<div><h3>Send a surprise</h3><p>See the shop the way a gifter sees it.</p>" +
        '<a class="btn btn-rose btn-small" href="/shuffle.html">Send a surprise</a></div>' +
        "</div>";
    } else if (footer && isResetPage) {
      footer.innerHTML =
        '<div class="wrap footer-grid">' +
        '<div><a class="logo" href="/index.html" aria-label="Surprise!! home"><img class="logo-img footer-logo" src="/assets/logo-horizontal.svg?v=' + ASSET_V + '" alt="Surprise!!" width="170" height="75" loading="lazy" decoding="async"></a>' +
        "<p>Back in, then send the surprise.</p></div>" +
        "<div><h3>Free cards</h3><p>Send a card with one private link.</p>" +
        '<a class="btn btn-rose btn-small" href="/send-card.html?occasion=new-year">Send a free card</a></div>' +
        "<div><h3>Your shop</h3><p>Manage products, combos and prices.</p>" +
        '<a href="/dashboard.html">Vendor dashboard</a><a href="/vendors.html">Browse vendors</a></div>' +
        "</div>";
    } else if (footer && isHomePage) {
      footer.innerHTML =
        '<div class="wrap footer-grid">' +
        '<div><a class="logo" href="/index.html" aria-label="Surprise!! home"><img class="logo-img footer-logo" src="/assets/logo-horizontal.svg?v=' + ASSET_V + '" alt="Surprise!!" width="170" height="75" loading="lazy" decoding="async"></a>' +
        "<p>Local vendors. Real surprises. Starting in Ado, growing nationwide.</p></div>" +
        "<div><h3>Explore</h3>" + NAV_ALL.map(function (i) { return '<a href="/' + i[0] + '">' + i[1] + "</a>"; }).join("") + "</div>" +
        "<div><h3>Our vendors</h3><p>Cakes, clothes, bags, perfumes and more.</p>" +
        '<a href="/vendors.html">Browse vendors</a><a href="/combos.html">Gift combos</a><a href="/shop.html">Shop gifts</a></div>' +
        "<div><h3>Send a surprise</h3><p>Combo, shuffle, or free card. Your pick.</p>" +
        '<a class="btn btn-rose btn-small" href="/shuffle.html">Shuffle a surprise</a></div>' +
        "</div>";
    } else if (footer) {
      footer.innerHTML =
        '<div class="wrap footer-grid">' +
        '<div><a class="logo" href="/index.html" aria-label="Surprise!! home"><img class="logo-img footer-logo" src="/assets/logo-horizontal.svg?v=' + ASSET_V + '" alt="Surprise!!" width="170" height="75" loading="lazy" decoding="async"></a>' +
        "<p>Pick it. A local vendor near your person delivers it.</p></div>" +
        "<div><h3>Explore</h3>" + NAV_ALL.map(function (i) { return '<a href="/' + i[0] + '">' + i[1] + "</a>"; }).join("") + "</div>" +
        "<div><h3>Sell with us</h3><p>Sell surprises in your city. Free founding shop page.</p>" +
        '<a href="/dashboard.html">Vendor dashboard</a><a href="/how-it-works.html">How it works</a></div>' +
        "<div><h3>Send a surprise</h3><p>Pick a vendor, combo or shuffle. Price and delivery confirmed before payment.</p>" +
        '<a class="btn btn-rose btn-small" href="/shuffle.html">Shuffle a surprise</a>' +
        '<a href="/vendors.html">Browse vendors</a></div>' +
        "</div>";
    }
    var bar = document.getElementById("sticky-bar");
    if (bar && (isManagePage || isResetPage || isVendorProfile)) {
      bar.innerHTML = "";
      bar.style.display = "none";
    } else if (bar && page === "send-card.html") {
      bar.innerHTML = '<div class="inner"><span class="label">' + window.SurpriseIcons.icon("mail") + 'Free card · gift optional</span>' +
        '<a class="btn btn-ghost" href="/cards.html">All cards</a>' +
        '<a class="btn btn-rose" href="#create-link-btn">Create free card</a></div>';
    } else if (bar && isCardPage) {
      bar.innerHTML = '<div class="inner"><span class="label">' + window.SurpriseIcons.icon("mail") + 'Free card · ' + window.SurpriseIcons.icon("gift") + 'gift optional</span>' +
        '<a class="btn btn-ghost" href="/vendors.html">Browse vendors</a>' +
        '<a class="btn btn-rose" href="/send-card.html?occasion=new-year">Send a free card</a></div>';
    } else if (bar && page === "vendors.html") {
      bar.innerHTML = '<div class="inner"><span class="label">Meet every shop.</span>' +
        '<a class="btn btn-ghost" href="/shuffle.html">Shuffle a surprise</a>' +
        '<a class="btn btn-rose" href="/combos.html">Send a surprise</a></div>';
    } else if (bar && page === "shuffle.html") {
      bar.innerHTML = '<div class="inner"><span class="label">Your shuffled mix.</span>' +
        '<a class="btn btn-ghost" href="/vendors.html">Browse vendors</a>' +
        '<a class="btn btn-wa" id="sticky-order-btn" href="#order-btn">Order this mix</a></div>';
    } else if (bar) {
      bar.innerHTML = '<div class="inner"><span class="label">Every vendor. One surprise.</span>' +
        '<a class="btn btn-ghost" href="/vendors.html">Browse vendors</a>' +
        '<a class="btn btn-rose" href="/shuffle.html">Send a surprise</a></div>';
    }
  }

  var COVERS = ["rose", "plum", "gold", "olive"];
  function coverName(vendor) {
    if (vendor && COVERS.indexOf(vendor.cover) !== -1) return vendor.cover;
    var key = String((vendor && (vendor.slug || vendor.id || vendor.name)) || "vendor");
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    return COVERS[h % COVERS.length];
  }
  function vendorStats(data, vendor) {
    var products = (data.products || []).filter(function (p) { return String(p.vendorId) === String(vendor.id); });
    var combos = (data.combos || []).filter(function (c) { return String(c.vendorId) === String(vendor.id); });
    var cats = [];
    products.forEach(function (p) { if (p.category && cats.indexOf(p.category) === -1) cats.push(p.category); });
    return { products: products, combos: combos, categories: cats };
  }
  function vendorBio(data, vendor) {
    if (vendor.tagline) return vendor.tagline;
    if (vendor.description) return vendor.description;
    var cats = vendorStats(data, vendor).categories;
    if (cats.length) {
      var list = cats.slice(0, 4).map(function (c) { return c.toLowerCase(); }).join(", ");
      return list.charAt(0).toUpperCase() + list.slice(1) + " for birthday and special-occasion gift combos.";
    }
    return "Gift items and combos for birthdays and special occasions.";
  }
  function avatarHtml(vendor, cls) {
    return '<div class="avatar' + (cls ? " " + cls : "") + '" aria-hidden="true">' + esc(initials(vendor.name)) + "</div>";
  }
  function coverHtml(vendor) {
    return '<div class="profile-cover cover-' + coverName(vendor) + '" aria-hidden="true">' +
      '<img class="cover-logo" src="/assets/logo-icon.svg" alt=""></div>';
  }
  function foundingBadge() { return '<span class="badge-founding">Founding vendor</span>'; }
  function profileUrl(vendor) { return "/vendors/" + encodeURIComponent(vendor.slug || vendor.id); }
  function normalizeSlug(value) {
    return String(value || "").toLowerCase().replace(/['’]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
  }
  function slugKey(value) {
    return normalizeSlug(value).replace(/-s-/g, "-").replace(/^([a-z]+)s-/, "$1-");
  }
  function vendorBySlug(data, slug) {
    var wanted = slugKey(slug);
    return (data.vendors || []).filter(function (v) {
      return v.slug === slug || String(v.id) === slug || slugKey(v.slug) === wanted;
    })[0] || null;
  }
  function vendorOrderLink(vendor) {
    return waLink(vendorWaNumber(vendor), vendorMessage(vendor, "I want to order from " + vendor.name +
      ". Please send me prices and delivery details.\nRecipient city/area: "));
  }

  function comboCard(data, combo, opts) {
    var vendor = vendorById(data, combo.vendorId);
    var names = (combo.items || []).map(function (id) {
      var p = productById(data, id);
      return p ? p.name : null;
    }).filter(Boolean);
    if (!names.length && combo.itemNames) names = combo.itemNames;
    var number = vendorWaNumber(vendor);
    var msg = vendorMessage(vendor, "I want the " + combo.name + " combo" +
      (vendor ? " from " + vendor.name : "") + "." + priceLine(comboPrice(data, combo)) + "\nRecipient city/area: ");
    return '<article class="card"><div class="photo">' + cardImg(combo, combo.name + " gift combo", opts) +
      '<span class="tag">Combo</span></div><div class="card-body"><h3>' + esc(combo.name) + "</h3>" +
      (combo.description ? "<p>" + esc(combo.description) + "</p>" : "") +
      '<p class="items">' + esc(names.join(" + ")) + "</p>" +
      (vendor ? '<p class="vendor-meta">by <a href="' + profileUrl(vendor) + '">' + esc(vendor.name) + "</a></p>" : "") +
      '<div class="card-foot"><span class="price">' + esc(comboPrice(data, combo) === null ? "Price on request" : comboPriceLabel(data, combo)) + "</span>" +
      '<a class="btn btn-wa btn-small" href="' + waLink(number, msg) + '">Order</a></div></div></article>';
  }
  function productCard(data, product) {
    var vendor = vendorById(data, product.vendorId);
    var number = vendorWaNumber(vendor);
    var msg = vendorMessage(vendor, "I want the " + product.name +
      (vendor ? " from " + vendor.name : "") + "." + priceLine(product.price) + "\nRecipient city/area: ");
    return '<article class="card"><div class="photo">' + cardImg(product, product.name) +
      '<span class="tag">' + esc(product.category || "Gift item") + '</span></div><div class="card-body"><h3>' + esc(product.name) + "</h3>" +
      (vendor ? '<p class="vendor-meta">by <a href="' + profileUrl(vendor) + '">' + esc(vendor.name) + "</a></p>" : "") +
      '<div class="card-foot"><span class="price">' + esc(priceLabel(product)) + "</span>" +
      '<a class="btn btn-wa btn-small" href="' + waLink(number, msg) + '">Order</a></div></div></article>';
  }
  function vendorCard(data, vendor) {
    var st = vendorStats(data, vendor);
    return '<article class="card profile-card">' + coverHtml(vendor) +
      '<div class="card-body">' + avatarHtml(vendor, "small") +
      '<div class="profile-name"><h3>' + esc(vendor.name) + "</h3>" + foundingBadge() + "</div>" +
      '<p class="handle">@' + esc(vendor.slug || vendor.id) + "</p>" +
      '<p class="profile-bio">' + esc(vendorBio(data, vendor)) + "</p>" +
      '<p class="vendor-meta">' + esc([vendor.location || "Location: ask on WhatsApp",
        vendor.deliveryAreas ? "Delivers: " + vendor.deliveryAreas : "Delivery areas: ask on WhatsApp"].join(" · ")) + "</p>" +
      '<div class="profile-stats">' +
      '<span class="stat-item"><span class="num">' + st.products.length + '</span><span class="lbl">Products</span></span>' +
      '<span class="stat-item"><span class="num">' + st.combos.length + '</span><span class="lbl">Combos</span></span>' +
      '<span class="stat-item"><span class="num">' + st.categories.length + '</span><span class="lbl">Categories</span></span></div>' +
      '<div class="card-foot"><a class="btn btn-rose btn-small" href="' + profileUrl(vendor) + '">View shop</a>' +
      '<a class="btn btn-ghost btn-small" href="/shuffle.html">Shuffle a surprise</a></div></div></article>';
  }

  function initials(name) {
    return String(name || "?").split(/\s+/).filter(Boolean).slice(0, 2)
      .map(function (w) { return w.charAt(0).toUpperCase(); }).join("") || "?";
  }
  function comboTextCard(data, combo) {
    var vendor = vendorById(data, combo.vendorId);
    var names = (combo.items || []).map(function (id) {
      var p = productById(data, id);
      return p ? p.name : null;
    }).filter(Boolean);
    if (!names.length && combo.itemNames) names = combo.itemNames;
    var number = vendorWaNumber(vendor);
    var msg = vendorMessage(vendor, "I want the " + combo.name + " combo" +
      (vendor ? " from " + vendor.name : "") + "." + priceLine(comboPrice(data, combo)) + "\nRecipient city/area: ");
    return '<article class="card text-card"><div class="card-body">' +
      '<span class="tag-inline">Combo</span><h3>' + esc(combo.name) + "</h3>" +
      (combo.description ? "<p>" + esc(combo.description) + "</p>" : "") +
      '<p class="items">' + esc(names.join(" + ")) + "</p>" +
      (vendor ? '<p class="vendor-meta">by <a href="/vendors/' + encodeURIComponent(vendor.slug || vendor.id) + '">' + esc(vendor.name) + "</a> — see photos on the shop page</p>" : "") +
      '<div class="card-foot"><span class="price">' + esc(comboPrice(data, combo) === null ? "Price on request" : comboPriceLabel(data, combo)) + "</span>" +
      '<a class="btn btn-wa btn-small" href="' + waLink(number, msg) + '">Order</a></div></div></article>';
  }
  function vendorTextCard(data, vendor) {
    var st = vendorStats(data, vendor);
    return '<article class="card profile-card">' + coverHtml(vendor) +
      '<div class="card-body">' + avatarHtml(vendor, "small") +
      '<div class="profile-name"><h3>' + esc(vendor.name) + "</h3>" + foundingBadge() + "</div>" +
      '<p class="handle">@' + esc(vendor.slug || vendor.id) + "</p>" +
      '<p class="profile-bio">' + esc(vendorBio(data, vendor)) + "</p>" +
      '<p class="vendor-meta">' + esc([vendor.location || "Location: ask on WhatsApp",
        vendor.deliveryAreas ? "Delivers: " + vendor.deliveryAreas : "Delivery areas: ask on WhatsApp"].join(" · ")) + "</p>" +
      '<div class="profile-stats">' +
      '<span class="stat-item"><span class="num">' + st.products.length + '</span><span class="lbl">Products</span></span>' +
      '<span class="stat-item"><span class="num">' + st.combos.length + '</span><span class="lbl">Combos</span></span></div>' +
      '<div class="card-foot"><a class="btn btn-rose btn-small" href="' + profileUrl(vendor) + '">View shop</a>' +
      '<a class="btn btn-ghost btn-small" href="/shuffle.html">Shuffle a surprise</a></div></div></article>';
  }

  function dayNumber() {
    var now = new Date();
    return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  }
  function rotate(list, offset) {
    if (!list.length) return list.slice();
    var start = ((offset % list.length) + list.length) % list.length;
    return list.slice(start).concat(list.slice(0, start));
  }
  function balancedByVendor(data, items, limit) {
    var vendors = rotate(approvedVendors(data), dayNumber());
    var queues = vendors.map(function (vendor, vendorIndex) {
      var own = (items || []).filter(function (item) {
        return String(item.vendorId) === String(vendor.id) && imgSrc(item);
      });
      function hasPrice(item) {
        return Array.isArray(item.items)
          ? comboPrice(data, item) !== null
          : validPrice(item.price) !== null;
      }
      return rotate(own.filter(hasPrice), dayNumber() + vendorIndex)
        .concat(rotate(own.filter(function (item) { return !hasPrice(item); }), dayNumber() + vendorIndex));
    });
    var picked = [];
    var round = 0;
    while (picked.length < limit) {
      var added = false;
      for (var i = 0; i < queues.length && picked.length < limit; i++) {
        if (queues[i][round]) { picked.push(queues[i][round]); added = true; }
      }
      if (!added) break;
      round++;
    }
    return picked;
  }
  function vendorRepresentative(data, vendor) {
    var items = balancedByVendor(data, (data.products || []).concat(data.combos || []), 999)
      .filter(function (item) { return String(item.vendorId) === String(vendor.id); });
    return items[0] || null;
  }
  function homeHeroMosaic(data) {
    var products = balancedByVendor(data, data.products || [], 6);
    if (!products.length) return "";
    return products.map(function (product, index) {
      var vendor = vendorById(data, product.vendorId);
      return '<a class="hero-mosaic-item" href="' + profileUrl(vendor) + '">' +
        cardImg(product, product.name + " from " + vendor.name, { priority: index === 0 }) +
        '<span>' + esc(vendor.name) + '</span></a>';
    }).join("");
  }
  function homeVendorCard(data, vendor) {
    var st = vendorStats(data, vendor);
    var representative = vendorRepresentative(data, vendor);
    var image = representative ? imgSrc(representative) : "";
    return '<article class="card profile-card home-vendor-card">' +
      (image
        ? '<a class="home-vendor-photo" href="' + profileUrl(vendor) + '">' + cardImg(representative, "Gift from " + vendor.name) + "</a>"
        : coverHtml(vendor)) +
      '<div class="card-body">' + avatarHtml(vendor, "small") +
      '<div class="profile-name"><h3>' + esc(vendor.name) + "</h3>" + foundingBadge() + "</div>" +
      '<p class="handle">@' + esc(vendor.slug || vendor.id) + "</p>" +
      '<p class="profile-bio">' + esc(vendorBio(data, vendor)) + "</p>" +
      '<p class="vendor-meta">' + esc(vendor.location || "Location: ask the vendor") + "</p>" +
      '<p class="vendor-meta">' + esc(vendor.deliveryAreas ? "Delivers: " + vendor.deliveryAreas : "Delivery areas: ask the vendor") + "</p>" +
      '<div class="profile-stats">' +
      '<span class="stat-item"><span class="num">' + st.products.length + '</span><span class="lbl">Products</span></span>' +
      '<span class="stat-item"><span class="num">' + st.combos.length + '</span><span class="lbl">Combos</span></span>' +
      '<span class="stat-item"><span class="num">' + st.categories.length + '</span><span class="lbl">Categories</span></span></div>' +
      '<div class="card-foot"><a class="btn btn-rose btn-small" href="' + profileUrl(vendor) + '">View shop</a></div></div></article>';
  }
  function homeComboCard(data, combo) {
    var vendor = vendorById(data, combo.vendorId);
    var names = (combo.items || []).map(function (id) {
      var product = productById(data, id);
      return product ? product.name : null;
    }).filter(Boolean);
    if (!names.length && combo.itemNames) names = combo.itemNames;
    return '<article class="card home-feature-card"><a class="photo" href="' + profileUrl(vendor) + '">' +
      cardImg(combo, combo.name + " by " + vendor.name) +
      '<span class="tag">Combo</span></a><div class="card-body"><h3>' + esc(combo.name) + "</h3>" +
      (combo.description ? "<p>" + esc(combo.description) + "</p>" : "") +
      '<p class="items">' + esc(names.join(" + ")) + "</p>" +
      '<p class="vendor-meta">by <a href="' + profileUrl(vendor) + '">' + esc(vendor.name) + "</a></p>" +
      '<div class="card-foot"><span class="price">' + esc(comboPrice(data, combo) === null ? "Price on request" : comboPriceLabel(data, combo)) + "</span>" +
      '<a class="btn btn-ghost btn-small" href="' + profileUrl(vendor) + '">View shop</a></div></div></article>';
  }
  function homeProductCard(data, product) {
    var vendor = vendorById(data, product.vendorId);
    return '<article class="card home-feature-card"><a class="photo" href="' + profileUrl(vendor) + '">' +
      cardImg(product, product.name + " by " + vendor.name) +
      '<span class="tag">' + esc(product.category || "Gift item") + '</span></a><div class="card-body"><h3>' + esc(product.name) + "</h3>" +
      '<p class="vendor-meta">by <a href="' + profileUrl(vendor) + '">' + esc(vendor.name) + "</a></p>" +
      '<div class="card-foot"><span class="price">' + esc(validPrice(product.price) === null ? "Price on request" : priceLabel(product)) + "</span>" +
      '<a class="btn btn-ghost btn-small" href="' + profileUrl(vendor) + '">View shop</a></div></div></article>';
  }
  function emptyState(text) { return '<div class="empty">' + esc(text) + "</div>"; }

  window.Surprise = {
    esc: esc, imgSrc: imgSrc, waLink: waLink, priceLabel: priceLabel,
    validPrice: validPrice, formatNaira: formatNaira, itemsPrice: itemsPrice,
    comboPrice: comboPrice, comboPriceLabel: comboPriceLabel,
    itemsPriceLabel: itemsPriceLabel, priceLine: priceLine,
    vendorById: vendorById, productById: productById, loadData: loadData, clearPublicDataCache: clearPublicDataCache,
    comboCard: comboCard, productCard: productCard, vendorCard: vendorCard,
    comboTextCard: comboTextCard, vendorTextCard: vendorTextCard,
    approvedVendors: approvedVendors, balancedByVendor: balancedByVendor,
    homeHeroMosaic: homeHeroMosaic, homeVendorCard: homeVendorCard,
    homeComboCard: homeComboCard, homeProductCard: homeProductCard,
    emptyState: emptyState, initials: initials, vendorStats: vendorStats, vendorBio: vendorBio,
    coverName: coverName, avatarHtml: avatarHtml, coverHtml: coverHtml, foundingBadge: foundingBadge,
    profileUrl: profileUrl, vendorBySlug: vendorBySlug, normalizeSlug: normalizeSlug, vendorOrderLink: vendorOrderLink,
    vendorWaNumber: vendorWaNumber, vendorMessage: vendorMessage,
    VENDOR_GREETING: VENDOR_GREETING, DEFAULT_WA: DEFAULT_WA, DEMO_KEY: DEMO_KEY
  };

  document.addEventListener("DOMContentLoaded", renderChrome);
})();

;
/* assets/captcha.js */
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
        return false;
      });
    });
  }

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

;
/* assets/dashboard.js */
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

  function mutate(entity, action, data, options) {
    options = options || {};
    if (state.mode === "live") {
      var payload = JSON.stringify({ entity: entity, action: action, data: data });
      return api("/api/manage", { method: "POST", timeoutMs: 60000, body: payload })
        .then(function (result) {
          if (S.clearPublicDataCache) S.clearPublicDataCache();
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
    ["login-form", "forgot-form", "admin-signup-form", "signup-form"].forEach(function (id) {
      var f = document.getElementById(id);
      if (f && window.SurpriseCaptcha) window.SurpriseCaptcha.attach(f);
    });
    var reset = document.getElementById("reset-demo");
    if (reset) reset.addEventListener("click", function () {
      localStorage.removeItem(S.DEMO_KEY); loadDemo(); notice("success", "Demo data reset to the Licia Stores catalogue."); render();
    });
  }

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
      var first = overlay.querySelector('[data-modal="keep"]') || overlay.querySelector(".dash-modal-x");
      if (first) first.focus({ preventScroll: true });
    }
    syncModalViewport();
  }

  function isHeic(file) {
    return /heic|heif/i.test(file.type || "") || /\.(heic|heif)$/i.test(file.name || "");
  }
  function decodePhoto(file) {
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

;
/* assets/update-check.js */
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

;
/* assets/ux.js */
/* Surprise!! UX polish: progressive enhancement only. */
(function(){
"use strict";
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function icon(n){return window.SurpriseIcons?window.SurpriseIcons.icon(n):""}

/* Light only: clear any stored dark preference from older visits. */
try{localStorage.removeItem("surprise_theme");document.documentElement.removeAttribute("data-theme")}catch(e){}

/* Safe-triangle More menu */
function initNav(){
 var more=$(".nav-more");if(!more||more.dataset.navInit)return;more.dataset.navInit="1";
 var btn=$(".nav-more-btn",more),menu=$(".nav-submenu",more),timer=null,last=null;
 btn.setAttribute("aria-haspopup","true");btn.setAttribute("aria-expanded","false");
 function open(v){more.classList.toggle("open",v);btn.setAttribute("aria-expanded",v?"true":"false")}
 btn.addEventListener("click",function(e){e.stopPropagation();open(!more.classList.contains("open"))});
 $$("a",menu).forEach(function(a){a.addEventListener("click",function(){open(false)})});
 if(fine){
  more.addEventListener("mouseenter",function(){clearTimeout(timer);open(true)});
  more.addEventListener("mousemove",function(e){last={x:e.clientX,y:e.clientY}});
  more.addEventListener("mouseleave",function(e){
   /* Keep open briefly while pointer travels diagonally toward submenu. */
   var r=menu.getBoundingClientRect();
   var toward=e.clientY<r.bottom&&e.clientX>r.left-70&&e.clientX<r.right+20;
   clearTimeout(timer);timer=setTimeout(function(){if(!more.matches(":hover"))open(false)},toward?420:120);
  });
 }
 document.addEventListener("click",function(e){if(more.classList.contains("open")&&!more.contains(e.target))open(false)});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&more.classList.contains("open")){open(false);btn.focus()}});
}

/* Toasts + check draw + decode */
function toast(text,type){
 var host=$(".ux-toasts");if(!host){host=document.createElement("div");host.className="ux-toasts";host.setAttribute("aria-live","polite");document.body.appendChild(host)}
 var el=document.createElement("div");el.className="ux-toast "+(type||"");
 el.innerHTML=(type==="success"?'<span class="ux-check-draw">'+icon("check-circle")+"</span>":icon(type==="error"?"x":"sparkles"))+"<span></span>";
 el.lastChild.textContent=text;host.appendChild(el);
 while(host.children.length>4)host.firstChild.remove();
 setTimeout(function(){el.style.opacity="0";setTimeout(function(){el.remove()},250)},4200);
 return el;
}
function decode(el){
 if(reduced||!el||el.dataset.decoded)return;el.dataset.decoded="1";
 var target=el.textContent,chars="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",i=0;
 var iv=setInterval(function(){i++;el.textContent=target.split("").map(function(c,j){return j<i*2||c===" "?c:chars[Math.floor(Math.random()*chars.length)]}).join("");
  if(i*2>=target.length){el.textContent=target;clearInterval(iv)}},28);
}
function pulse(el){if(!el||reduced)return;el.classList.remove("ux-pulse");void el.offsetWidth;el.classList.add("ux-pulse")}

/* Rolling numbers */
function roll(el){
 if(el.dataset.rolled)return;var raw=el.textContent.trim(),m=raw.match(/^([^\d]*)([\d,]+)(.*)$/);if(!m)return;
 var end=parseInt(m[2].replace(/,/g,""),10);if(!isFinite(end)||end>10000000)return;el.dataset.rolled="1";
 if(reduced)return;var start=performance.now();
 function frame(now){var p=Math.min(1,(now-start)/650),v=Math.round(end*(1-Math.pow(1-p,3)));
  el.textContent=m[1]+v.toLocaleString("en-NG")+m[3];if(p<1)requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
}

/* Reveal, carousel depth, avatar stack */
var revealIO=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("ux-in");revealIO.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -4% 0px"}):null;
function enhance(root){
 root=root||document;
 $$(".card,.step,.inbox-card,.my-card",root).forEach(function(el,i){
  if(el.classList.contains("ux-reveal"))return;el.classList.add("ux-reveal");el.style.setProperty("--ux-i",i%6);
 });
 if(revealIO){$$(".ux-reveal:not(.ux-in)",root).forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add("ux-in");else revealIO.observe(el)})}
 else $$(".ux-reveal",root).forEach(function(el){el.classList.add("ux-in")});
 ["featured-combos","featured-products","vendor-shops"].forEach(function(id){var el=document.getElementById(id);if(el)el.classList.add("ux-carousel")});
 $$(".ux-carousel",root).forEach(function(car){
  if(car.dataset.depth)return;car.dataset.depth="1";
  function active(){var mid=car.scrollLeft+car.clientWidth/2,best=null,bd=1e9;
   Array.prototype.forEach.call(car.children,function(c){var d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;best=c}});
   Array.prototype.forEach.call(car.children,function(c){c.classList.toggle("ux-active",c===best)})}
  var ticking=false;car.addEventListener("scroll",function(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;active()})},{passive:true});active();
 });
 var names=$("#hero-vendor-names");
 if(names&&!$(".avatar-stack",names)){
  var vendors=$$("#vendor-shops .profile-name h3").map(function(h){return h.textContent.trim()});
  if(vendors.length){var s=document.createElement("span");s.className="avatar-stack";s.setAttribute("aria-label","Vendors: "+vendors.join(", "));
   s.innerHTML=vendors.slice(0,6).map(function(n){return '<span class="stack-av" title="'+n.replace(/"/g,"")+'">'+n.split(/\s+/).slice(0,2).map(function(w){return w[0]}).join("")+"</span>"}).join("");
   names.insertBefore(s,names.firstChild)}
 }
 $$(".stat .value,.profile-stats .num,.inbox-count",root).forEach(roll);
 initTabs(root);initHoldDelete(root);initSwipe(root);initTooltips(root);
}

/* Sliding tabs */
function initTabs(root){
 $$(".profile-tabs,.dash-tabs,.inbox-filters,.tabs",root).forEach(function(bar){
  if(bar.dataset.ink)return;bar.dataset.ink="1";bar.classList.add("ux-tabs");
  var ink=document.createElement("span");ink.className="ux-tab-ink";bar.appendChild(ink);
  function move(){var a=$(".active,[aria-selected='true'],[aria-pressed='true']",bar);
   if(!a){ink.style.width="0";return}ink.style.left=(a.offsetLeft+10)+"px";ink.style.width=Math.max(0,a.offsetWidth-20)+"px"}
  bar.addEventListener("click",function(){setTimeout(move,30)});window.addEventListener("resize",move);setTimeout(move,60);
 });
}

/* Hold-to-delete with keyboard hold alternative */
function initHoldDelete(root){
 $$("[data-modal='confirm-delete'],#card-delete-confirm",root).forEach(function(btn){
  if(btn.dataset.hold)return;btn.dataset.hold="1";btn.classList.add("hold-delete");
  if(!$(".hold-hint",btn)){var h=document.createElement("span");h.className="hold-hint";h.textContent="Press and hold to delete";btn.appendChild(h)}
  var start=0,raf=0,done=false;
  function tick(){var p=Math.min(1,(performance.now()-start)/900);btn.style.setProperty("--hold",p);
   if(p>=1){done=true;btn.click();reset()}else raf=requestAnimationFrame(tick)}
  function begin(e){if(done)return;start=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
  function reset(){cancelAnimationFrame(raf);btn.style.setProperty("--hold",0)}
  btn.addEventListener("click",function(e){if(!done){e.preventDefault();e.stopImmediatePropagation();pulse(btn)}done=false},true);
  btn.addEventListener("pointerdown",begin);["pointerup","pointerleave","pointercancel"].forEach(function(ev){btn.addEventListener(ev,reset)});
  btn.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&!e.repeat){e.preventDefault();begin()}});
  btn.addEventListener("keyup",function(e){if(e.key==="Enter"||e.key===" ")reset()});
 });
}

/* Swipe rows: reveal existing actions, never auto-delete */
function initSwipe(root){
 if(fine)return;
 $$(".dash-row,.inbox-card,.my-card",root).forEach(function(row){
  if(row.dataset.swipe)return;row.dataset.swipe="1";row.classList.add("swipe-row");
  var x=null;
  row.addEventListener("touchstart",function(e){x=e.touches[0].clientX},{passive:true});
  row.addEventListener("touchend",function(e){if(x===null)return;var dx=e.changedTouches[0].clientX-x;
   if(dx<-45)row.classList.add("swiped");if(dx>35)row.classList.remove("swiped");x=null},{passive:true});
 });
}

/* Tooltips: first delay, then instant */
var tipSeen=false,tipEl=null,tipTimer=null;
function initTooltips(root){
 $$("button[aria-label],a[aria-label],[data-tooltip]",root).forEach(function(el){
  if(el.dataset.tip)return;var label=el.dataset.tooltip||el.getAttribute("aria-label");if(!label||label.length>42)return;el.dataset.tip="1";
  function show(){if(!fine)return;if(!tipEl){tipEl=document.createElement("div");tipEl.className="ux-tip";document.body.appendChild(tipEl)}
   var r=el.getBoundingClientRect();tipEl.textContent=label;tipEl.style.left=Math.max(76,Math.min(innerWidth-76,r.left+r.width/2))+"px";tipEl.style.top=(r.bottom+8)+"px";
   tipTimer=setTimeout(function(){tipEl.classList.add("show");tipSeen=true},tipSeen?0:550)}
  function hide(){clearTimeout(tipTimer);if(tipEl)tipEl.classList.remove("show")}
  el.addEventListener("mouseenter",show);el.addEventListener("mouseleave",hide);
  el.addEventListener("click",hide);el.addEventListener("blur",hide);
 });
}

/* Copy/share/order/reaction pulse + icon swap */
document.addEventListener("click",function(e){
 var el=e.target.closest("button,a");if(!el)return;
 var text=(el.textContent||"").toLowerCase();
 if(/copy|share|order|whatsapp|reaction|love it|touched|laugh|thankful|keep|save/.test(text)||el.hasAttribute("data-reaction"))pulse(el);
 if(/copy/.test(text)){
  var old=el.innerHTML;el.classList.add("ux-swapping");
  setTimeout(function(){el.innerHTML=icon("check")+"Copied";el.classList.remove("ux-swapping");
   setTimeout(function(){el.innerHTML=old},1600)},180);
 }
 var card=e.target.closest(".card,.hero-mosaic-item");
 if(card){var img=$("img",card);if(img&&document.startViewTransition)img.classList.add("ux-shared")}
 /* Origin-aware modal */
 var r=el.getBoundingClientRect();
 document.documentElement.style.setProperty("--ux-origin-x",(r.left+r.width/2)+"px");
 setTimeout(function(){$$(".dash-modal").forEach(function(m){var mr=m.getBoundingClientRect();
  m.style.setProperty("--ux-origin",((r.left+r.width/2-mr.left)/mr.width*100)+"% "+((r.top+r.height/2-mr.top)/mr.height*100)+"%")})},30);
},true);

/* Notices -> toast stack, success decode/check, error shake */
var seenNotices=new WeakSet();
function watchNotices(){
 $$(".notice.success,.notice.error,[role='alert']").forEach(function(n){
  if(n.classList.contains("no-toast")){seenNotices.add(n);return}
  if(seenNotices.has(n)||!n.textContent.trim())return;seenNotices.add(n);
  var type=n.classList.contains("error")||n.getAttribute("role")==="alert"?"error":"success";
  toast(n.textContent.trim().slice(0,180),type);
  if(type==="error"){n.classList.add("ux-shake");var f=$("input,textarea,select",n.closest("form")||document);if(f)f.classList.add("ux-shake")}
  else decode($("strong",n)||n);
 });
}
document.addEventListener("invalid",function(e){e.target.classList.add("ux-touched","ux-shake");
 setTimeout(function(){e.target.classList.remove("ux-shake")},500)},true);

/* Menu icon swap */
function initMenuIcon(){
 var btn=$("#menu-btn"),nav=$("#nav-links");if(!btn||!nav||btn.dataset.menuInit)return;btn.dataset.menuInit="1";
 function sync(){var open=nav.classList.contains("open");
  btn.innerHTML=icon(open?"x":"menu")+(open?"Close":"Menu");btn.setAttribute("aria-label",open?"Close menu":"Open menu")}
 btn.addEventListener("click",function(){btn.classList.add("ux-swapping");setTimeout(function(){sync();btn.classList.remove("ux-swapping")},140)});
 sync();
}

function boot(){initNav();initMenuIcon();enhance(document);$$(".notice.success,.notice.error,[role='alert']").forEach(function(n){seenNotices.add(n)});
 var pending=false;
 var mo=new MutationObserver(function(){
  if(pending)return;pending=true;
  requestAnimationFrame(function(){pending=false;enhance(document);watchNotices();initNav();initMenuIcon()});
 });
 mo.observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.SurpriseUX={toast:toast,pulse:pulse,decode:decode,enhance:enhance};
})();
