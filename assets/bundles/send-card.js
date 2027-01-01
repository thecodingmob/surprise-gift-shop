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
/* assets/cards-core.js */
(function () {
  "use strict";

  var OCCASIONS = [
    { id: "new-year", label: "New Year", icon: "fireworks", featured: true },
    { id: "birthday", label: "Birthday", icon: "cake" },
    { id: "anniversary", label: "Anniversary", icon: "hearts" },
    { id: "congratulations", label: "Congratulations", icon: "trophy" },
    { id: "thank-you", label: "Thank You", icon: "pray" },
    { id: "just-because", label: "Just Because", icon: "mail" }
  ];
  var GROUPS = [
    { id: "friends", label: "Friends", icon: "handshake", section: "Close circle",
      ids: ["p03", "p16", "p17", "p20", "p25", "p27", "p28", "p10", "p11", "p19"],
      keywords: ["beanie", "tumbler", "sunglasses", "spray", "patches", "fan"],
      comboNames: ["My Person Mix", "Squad Surprise", "Friendship Combo", "No Wahala Mix"] },
    { id: "bestie", label: "Bestie", icon: "sparkles", section: "Close circle",
      ids: ["p17", "p28", "p01", "p32", "p07", "p20", "p42"],
      keywords: ["tumbler", "beanie", "bracelet", "handbag", "perfume", "patches", "teddy"],
      comboNames: ["Bestie Forever", "My Partner in Crime", "Soft Girl Bestie", "Ride or Die Mix"] },
    { id: "lovers", label: "Lovers", icon: "heart", section: "Close circle",
      ids: ["p34", "p44", "p32", "p39", "p07", "p01", "p37", "p42", "p33"],
      keywords: ["teddy", "handbag", "perfume", "bracelet", "panda"],
      comboNames: ["All My Heart", "Big Love Mix", "Sweetheart Surprise", "For You Only"] },
    { id: "tech-bro", label: "Tech Bro", icon: "headphones", section: "Close circle",
      ids: ["p23", "p24", "p21", "p41", "p18", "p29", "p16"],
      keywords: ["smartwatch", "ring light", "turbo", "flask", "fan", "tumbler"],
      comboNames: ["Big Man Gadgets", "No Lag Combo", "Creator Pack", "Tech Bro Special"] },
    { id: "family", label: "Family", icon: "home", section: "Family",
      ids: ["p35", "p41", "p40", "p43", "p33", "p38", "p42", "p09", "p15"],
      keywords: ["luggage", "flask", "blender", "teddy", "panda", "spray"],
      comboNames: ["Home Sweet Home", "Family Love Pack", "Heart of Home", "For The House"] },
    { id: "parents", label: "Parents", icon: "users", section: "Family",
      ids: ["p35", "p41", "p40", "p09", "p15", "p42"],
      keywords: ["luggage", "flask", "blender", "spray", "teddy"],
      comboNames: ["For Mummy and Daddy", "Honour Pack", "Home Pillars", "Thank You, Parents"] },
    { id: "siblings", label: "Siblings", icon: "users", section: "Family",
      ids: ["p30", "p03", "p16", "p27", "p10", "p19"],
      keywords: ["jersey", "beanie", "tumbler", "sunglasses", "spray", "fan"],
      comboNames: ["Bloodline Mix", "Sibling Wahala Pack", "Same House Energy", "My Own Blood"] },
    { id: "uncles", label: "Uncles", icon: "tie", section: "Family",
      ids: ["p06", "p02", "p41", "p30", "p11", "p14"],
      keywords: ["perfume", "necklace", "flask", "jersey", "spray"],
      comboNames: ["For Uncle", "Big Man Respect Pack", "Uncle's Honour Mix", "Family Pillar Pack"] },
    { id: "aunties", label: "Aunties", icon: "crown", section: "Family",
      ids: ["p32", "p39", "p07", "p01", "p42", "p09"],
      keywords: ["handbag", "perfume", "bracelet", "teddy", "spray"],
      comboNames: ["For Aunty", "Aunty's Soft Life Pack", "Queen Aunty Mix", "Family Grace Pack"] },
    { id: "relatives", label: "Relatives", icon: "sprout", section: "Family",
      ids: ["p42", "p41", "p09", "p01", "p28", "p13"],
      keywords: ["teddy", "flask", "spray", "bracelet", "beanie"],
      comboNames: ["Family Tree Mix", "Our People Pack", "Bloodline Blessings", "Relatives Love Pack"] },
    { id: "grandparents", label: "Grandparents", icon: "flower", section: "Family",
      ids: ["p42", "p41", "p15", "p40", "p33"],
      keywords: ["teddy", "flask", "blender"],
      comboNames: ["For Grandma and Grandpa", "Long Life Pack", "Roots and Blessings", "Golden Years Mix"] },
    { id: "cousins", label: "Cousins", icon: "party", section: "Family",
      ids: ["p30", "p17", "p27", "p20", "p10", "p19"],
      keywords: ["jersey", "tumbler", "sunglasses", "patches", "spray", "fan"],
      comboNames: ["Cousin Crew Mix", "Family Party Pack", "Cousins for Life", "No Dulling Cousins"] },
    { id: "mentor-boss", label: "Mentor/Boss", icon: "compass", section: "Respect & work",
      ids: ["p41", "p02", "p06", "p23", "p16"],
      keywords: ["flask", "necklace", "perfume", "smartwatch", "tumbler"],
      comboNames: ["For My Mentor", "Boss Appreciation Pack", "Guidance and Growth", "Respect Pack"] },
    { id: "pastor", label: "Pastor", icon: "dove", section: "Respect & work",
      ids: ["p41", "p42", "p09", "p15"],
      keywords: ["flask", "teddy", "spray"],
      comboNames: ["For Pastor", "Blessing and Honour", "Shepherd's Pack", "Grace Appreciation"] },
    { id: "colleagues", label: "Colleagues", icon: "briefcase", section: "Respect & work",
      ids: ["p41", "p16", "p18", "p13", "p10"],
      keywords: ["flask", "tumbler", "fan", "spray"],
      comboNames: ["Team Appreciation", "Work Family Mix", "Colleague Cheers", "Office Soft Life"] },
    { id: "neighbours", label: "Neighbours", icon: "home", section: "Respect & work",
      ids: ["p42", "p40", "p09", "p13", "p28"],
      keywords: ["teddy", "blender", "spray", "beanie"],
      comboNames: ["Good Neighbour Pack", "Street Family Mix", "Next Door Blessings", "Compound Love Pack"] },
    { id: "tech-group", label: "Tech Group", icon: "laptop", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Naija Devs Circle",
      ids: ["p23", "p24", "p21", "p41", "p18", "p16"],
      keywords: ["smartwatch", "ring light", "turbo", "flask", "fan", "tumbler"],
      comboNames: ["For The Tech Group", "No Lag Crew Pack", "Builders Circle Mix", "Ship It Surprise"] },
    { id: "school-class-group", label: "School Class Group", icon: "graduation", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. SS3 Class of 2026",
      ids: ["p16", "p17", "p28", "p20", "p03", "p19"],
      keywords: ["tumbler", "beanie", "patches", "fan"],
      comboNames: ["For The Class Group", "Class Memories Pack", "School Family Mix", "No Dulling Class"] },
    { id: "family-group", label: "Family Group", icon: "users", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. The Adeyemi Family",
      ids: ["p35", "p41", "p40", "p42", "p09"],
      keywords: ["luggage", "flask", "blender", "teddy", "spray"],
      comboNames: ["For The Family Group", "Our People Pack", "Home Is Us Mix", "Family Love Bundle"] },
    { id: "church-group", label: "Church Group", icon: "church", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Grace Chapel Youth",
      ids: ["p41", "p42", "p09", "p15"],
      keywords: ["flask", "teddy", "spray"],
      comboNames: ["For The Church Family", "Grace And Favour Pack", "Fellowship Mix", "Blessings Bundle"] },
    { id: "office-team", label: "Office Team", icon: "briefcase", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Sales Team",
      ids: ["p41", "p16", "p18", "p23", "p10"],
      keywords: ["flask", "tumbler", "fan", "smartwatch", "spray"],
      comboNames: ["For The Office Team", "Team Wins Pack", "Work Family Mix", "No Wahala Office"] },
    { id: "study-group", label: "Study Group", icon: "book", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. WAEC Study Circle",
      ids: ["p16", "p41", "p18", "p29", "p28"],
      keywords: ["tumbler", "flask", "fan", "beanie"],
      comboNames: ["For The Study Group", "Brain Work Pack", "We Go Pass Mix", "Focus Crew Bundle"] },
    { id: "alumni-group", label: "Alumni Group", icon: "building", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Class of 2018 Alumni",
      ids: ["p30", "p16", "p27", "p10", "p42"],
      keywords: ["jersey", "tumbler", "sunglasses", "spray", "teddy"],
      comboNames: ["For The Alumni Group", "Old School Memories", "Class Forever Pack", "Reunion Mix"] },
    { id: "community-group", label: "Community Group", icon: "hands", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Ado Youth Forum",
      ids: ["p42", "p40", "p09", "p28", "p13"],
      keywords: ["teddy", "blender", "spray", "beanie"],
      comboNames: ["For Our Community", "Together We Rise Pack", "Neighbourhood Love Mix", "Community Blessings"] },
    { id: "sports-group", label: "Football / Sports Group", icon: "ball", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Saturday Football Crew",
      ids: ["p30", "p41", "p10", "p19", "p16"],
      keywords: ["jersey", "flask", "spray", "fan", "tumbler"],
      comboNames: ["For The Sports Crew", "Match Day Pack", "Team Spirit Mix", "Champions Bundle"] },
    { id: "business-group", label: "Business Group", icon: "chart", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Ado Business Connect",
      ids: ["p41", "p23", "p06", "p16", "p02"],
      keywords: ["flask", "smartwatch", "perfume", "tumbler", "necklace"],
      comboNames: ["For The Business Group", "Growth Circle Pack", "Money With Peace Mix", "Builders Bundle"] },
    { id: "others", label: "Others", icon: "gift", section: "Respect & work",
      ids: ["p42", "p09", "p01", "p28", "p08", "p20", "p17", "p13"],
      keywords: ["teddy", "spray", "bracelet", "beanie", "patches", "tumbler"],
      comboNames: ["Sweet and Simple", "Little Things", "Warm Wishes Mix", "Thoughtful Pick"] }
  ];

  var TONES = [
    { id: "warm", label: "Warm", icon: "heart", words: ["love","heart","warm","peace","home","kindness","gentle","comfort","always","cherish"] },
    { id: "funny", label: "Funny", icon: "laugh", words: ["laugh","laughter","smile","joy","fun","wahala","party","dance","silly","ginger"] },
    { id: "proud", label: "Proud", icon: "star", words: ["proud","strong","growth","win","success","shine","brave","greatness","achieve","rise"] },
    { id: "grateful", label: "Grateful", icon: "pray", words: ["thank","grateful","appreciate","blessing","support","kindness","help","presence","gift"] },
    { id: "romantic", label: "Romantic", icon: "hearts", words: ["love","heart","you","forever","darling","beautiful","sweetheart","kiss","mine","adore"] }
  ];
  function toneById(id){return TONES.filter(function(t){return t.id===id;})[0]||TONES[0];}
  function toneScore(variant,toneId){var t=toneById(toneId),text=(variant[0]+" "+variant[1]).toLowerCase(),score=0;t.words.forEach(function(w){if(text.indexOf(w)!==-1)score++;});if(variant[2]&&variant[2]===toneId)score+=6;return score;}
  function formatCardDate(value){var d=value?new Date(value):new Date();if(isNaN(d))d=new Date();return d.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});}

  var PALETTES = [
    { bg: "#0F5132", bg2: "#1E7A4C", ink: "#FFFFFF", accent: "#FFD166", soft: "#EAF7EE", pill: "rgba(255,255,255,.16)" },
    { bg: "#2B1B2E", bg2: "#6D2B52", ink: "#FFFFFF", accent: "#FFB3C7", soft: "#FBEFF4", pill: "rgba(255,255,255,.16)" },
    { bg: "#8E2A4E", bg2: "#B83A5E", ink: "#FFFFFF", accent: "#FFD166", soft: "#FFF0F4", pill: "rgba(255,255,255,.18)" },
    { bg: "#FFF7E6", bg2: "#F3D98B", ink: "#2B1B2E", accent: "#A83E63", soft: "#5B2333", pill: "rgba(43,27,46,.10)" },
    { bg: "#5F4B16", bg2: "#8A6D1F", ink: "#FFFFFF", accent: "#FFE9A8", soft: "#FFF8E1", pill: "rgba(255,255,255,.18)" },
    { bg: "#5E1224", bg2: "#8E2434", ink: "#FFFFFF", accent: "#FFD166", soft: "#FDECEF", pill: "rgba(255,255,255,.16)" },
    { bg: "#073B3A", bg2: "#0E6B5C", ink: "#FFFFFF", accent: "#FFC857", soft: "#E7F6F1", pill: "rgba(255,255,255,.16)" },
    { bg: "#7A2E0E", bg2: "#C65D21", ink: "#FFFFFF", accent: "#FFE1A8", soft: "#FFF3E4", pill: "rgba(255,255,255,.18)" }
  ];
  function applyPalette(el, palette) {
    if (!el || !palette) return;
    el.style.setProperty("--card-bg", "linear-gradient(150deg," + palette.bg + " 0%," + palette.bg2 + " 100%)");
    el.style.setProperty("--card-bg-solid", palette.bg);
    el.style.setProperty("--card-bg2", palette.bg2);
    el.style.setProperty("--card-ink", palette.ink);
    el.style.setProperty("--card-soft", palette.soft);
    el.style.setProperty("--card-accent", palette.accent);
    el.style.setProperty("--card-pill", palette.pill);
  }
  var MOTIFS = {
    "boxing-day": ["gift", "ribbon", "heart", "sparkles"],
    "christmas": ["tree", "snow", "gift", "sparkles"],
    "birthday": ["cake", "balloon", "party", "cupcake"],
    "anniversary": ["hearts", "cheers", "rose", "ring"],
    "new-year": ["fireworks", "cheers", "sparkles", "star"],
    "congratulations": ["trophy", "party", "star", "cheers"],
    "thank-you": ["pray", "bouquet", "heart", "sparkles"],
    "just-because": ["mail", "flower", "gift", "sun"]
  };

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
  

  var LEGACY_OCCASIONS = [
    { id: "christmas", label: "Christmas", icon: "tree", legacy: true },
    { id: "boxing-day", label: "Boxing Day", icon: "gift", legacy: true }
  ];
  function occasionById(id) {
    return OCCASIONS.filter(function (o) { return o.id === id; })[0] ||
      LEGACY_OCCASIONS.filter(function (o) { return o.id === id; })[0] || OCCASIONS[0];
  }
  function occasionForCreation(id) {
    return OCCASIONS.filter(function (o) { return o.id === id; })[0] || OCCASIONS[0];
  }
  function groupById(id) {
    return GROUPS.filter(function (g) { return g.id === id; })[0] || GROUPS[0];
  }
  function isWhatsAppGroup(id) { return !!groupById(id).whatsappGroup; }
  function poolFor(group, products) {
    var all = (products || []).slice();
    var pool = all.filter(function (p) { return group.ids.indexOf(String(p.id)) !== -1; });
    if (pool.length < 4) {
      var extra = all.filter(function (p) {
        if (pool.indexOf(p) !== -1) return false;
        var hay = (String(p.name || "") + " " + String(p.category || "")).toLowerCase();
        return group.keywords.some(function (k) { return hay.indexOf(k) !== -1; });
      });
      pool = pool.concat(extra);
    }
    if (pool.length < 4) pool = pool.concat(all.filter(function (p) { return pool.indexOf(p) === -1; }));
    return pool;
  }
  function pickCombo(group, products, rand) {
    rand = rand || Math.random;
    var pool = poolFor(group, products).slice();
    var count = Math.min(pool.length, rand() < 0.5 ? 3 : 4);
    var picked = [];
    while (picked.length < count && pool.length) {
      var idx = Math.floor(rand() * pool.length);
      picked.push(pool.splice(idx, 1)[0]);
    }
    return {
      name: group.comboNames[Math.floor(rand() * group.comboNames.length)],
      items: picked
    };
  }
  var drawBags = {};
  var lastDrawn = {};
  function resetDrawBags() { drawBags = {}; lastDrawn = {}; }
  function refillDrawBag(key, variants, tone, rand) {
    var seen = {};
    var entries = [];
    variants.forEach(function (variant, i) {
      var signature = variant[0] + "\n" + variant[1];
      if (seen[signature]) return;
      seen[signature] = true;
      var score = tone ? toneScore(variant, tone) : 0;
      var weight = tone ? 1 + (score * score) / 4 : 1;
      entries.push({ i: i, key: Math.pow(Math.max(rand(), 1e-9), 1 / weight) });
    });
    entries.sort(function (a, b) { return b.key - a.key; });
    drawBags[key] = entries.map(function (entry) { return entry.i; });
    return drawBags[key];
  }
  function drawCard(occasionId, groupId, products, opts) {
    opts = opts || {};
    var rand = opts.rand || Math.random;
    var occ = occasionById(occasionId);
    var group = groupById(groupId);
    var variants = CARDS[occ.id][group.id];
    var tone = opts.tone ? toneById(opts.tone).id : "";
    var bagKey = occ.id + "|" + group.id + "|" + (tone || "any");
    var bag = drawBags[bagKey];
    if (!bag || !bag.length) bag = refillDrawBag(bagKey, variants, tone, rand);
    var avoid = opts.avoidIndex != null ? opts.avoidIndex : lastDrawn[bagKey];
    if (variants.length > 1 && bag.length === 1 && bag[0] === avoid) {
      bag = refillDrawBag(bagKey, variants, tone, rand);
    }
    if (variants.length > 1 && bag.length > 1 && bag[0] === avoid) {
      bag.push(bag.shift());
      if (bag[0] === avoid) {
        for (var swap = 1; swap < bag.length; swap++) {
          if (bag[swap] !== avoid) {
            var held = bag[0]; bag[0] = bag[swap]; bag[swap] = held;
            break;
          }
        }
      }
    }
    var idx = bag.shift();
    lastDrawn[bagKey] = idx;
    var designIdx = opts.lockDesign && opts.current ? opts.current.designIndex : idx;
    var messageIdx = idx;
    var paletteIdx = occ.id === "boxing-day" ? [6, 7, 0, 3][designIdx % 4] : designIdx % PALETTES.length;
    var palette = PALETTES[paletteIdx];
    var motif = MOTIFS[occ.id][designIdx % MOTIFS[occ.id].length];
    return {
      occasion: occ, group: group,
      designIndex: designIdx, paletteIndex: paletteIdx, messageIndex: messageIdx,
      headline: variants[messageIdx][0],
      message: variants[messageIdx][1],
      palette: palette, motif: motif,
      combo: pickCombo(group, products, rand)
    };
  }

  var PALETTE_NAMES = ["green", "plum", "rose", "cream", "olive", "wine", "boxing-teal", "boxing-coral"];

  function wrapCanvasText(ctx,text,x,y,maxWidth,lineHeight,align){
    var words=String(text||"").split(/\s+/).filter(Boolean),line="",yy=y;ctx.textAlign=align||"center";
    words.forEach(function(word){var test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,yy);line=word;yy+=lineHeight;}else line=test;});
    if(line){ctx.fillText(line,x,yy);yy+=lineHeight;}return yy;
  }
  function downloadKeepsake(card){
    card=card||{};
    var motifImg=null;
    var render=function(){
      var canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1620;
      var ctx=canvas.getContext("2d"),p=card.palette||PALETTES[0];
      ctx.fillStyle="#FFFDF8";ctx.fillRect(0,0,1080,1620);
      ctx.globalAlpha=.05;ctx.fillStyle="#8A6D1F";
      for(var i=0;i<900;i++){ctx.fillRect(Math.random()*1080,Math.random()*1620,1.4,1.4);}
      ctx.globalAlpha=1;
      var grad=ctx.createLinearGradient(0,0,1080,650);grad.addColorStop(0,p.bg);grad.addColorStop(1,p.bg2);
      ctx.fillStyle=grad;ctx.fillRect(0,0,1080,650);
      ctx.strokeStyle=p.accent;ctx.lineWidth=3;ctx.globalAlpha=.75;ctx.strokeRect(34,34,1012,582);ctx.globalAlpha=1;
      ctx.textAlign="center";
      ctx.beginPath();ctx.arc(540,150,74,0,Math.PI*2);var badge=ctx.createLinearGradient(466,76,614,224);badge.addColorStop(0,"#FFF3C4");badge.addColorStop(.55,"#FFD166");badge.addColorStop(1,"#F6A8C0");ctx.fillStyle=badge;ctx.fill();
      ctx.lineWidth=6;ctx.strokeStyle="#C9A24B";ctx.stroke();
      if(motifImg){try{ctx.drawImage(motifImg,486,96,108,108);}catch(e){}}
      ctx.font="700 27px 'DM Sans',sans-serif";ctx.fillStyle=p.soft;
      ctx.fillText(String(card.occasionLabel||"Surprise card").toUpperCase(),540,282);
      ctx.font="600 68px Fraunces,Georgia,serif";ctx.fillStyle=p.ink;
      var hy=wrapCanvasText(ctx,card.headline||"",540,365,900,78);
      ctx.font="italic 500 42px Newsreader,Georgia,serif";ctx.fillStyle=p.soft;
      if(card.recipientName)ctx.fillText("For "+card.recipientName,540,Math.min(565,hy+38));
      ctx.save();ctx.translate(880,112);ctx.rotate(.12);ctx.strokeStyle=p.soft;ctx.lineWidth=3;ctx.globalAlpha=.85;
      ctx.beginPath();ctx.arc(0,0,72,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(0,0,58,0,Math.PI*2);ctx.stroke();
      ctx.fillStyle=p.soft;ctx.font="700 19px 'DM Sans',sans-serif";ctx.fillText("SURPRISE!!",0,-8);
      ctx.font="500 18px 'DM Sans',sans-serif";wrapCanvasText(ctx,formatCardDate(card.createdAt),0,20,104,21);ctx.restore();ctx.globalAlpha=1;
      var y=745;ctx.fillStyle="#A83E63";ctx.font="700 25px 'DM Sans',sans-serif";ctx.textAlign="center";
      ctx.fillText("INSIDE THE CARD",540,y);y+=58;
      ctx.fillStyle="#2B1B2E";ctx.font="600 50px Fraunces,Georgia,serif";
      y=wrapCanvasText(ctx,card.headline||"",540,y,900,60)+18;
      var size=42,lineHeight=62,lines;
      function measure(sz){ctx.font="500 "+sz+"px Newsreader,Georgia,serif";var words=String(card.message||"").split(/\s+/),out=[],line="";words.forEach(function(w){var t=line?line+" "+w:w;if(ctx.measureText(t).width>880&&line){out.push(line);line=w;}else line=t;});if(line)out.push(line);return out;}
      lines=measure(size);while(lines.length*lineHeight>360&&size>32){size-=2;lineHeight=Math.round(size*1.48);lines=measure(size);}
      ctx.font="500 "+size+"px Newsreader,Georgia,serif";ctx.fillStyle="#2B1B2E";
      lines.forEach(function(line){ctx.fillText(line,540,y);y+=lineHeight;});
      if(card.memoryLine){y+=22;ctx.fillStyle="#A83E63";ctx.font="700 23px 'DM Sans',sans-serif";ctx.fillText(String(card.memoryLabel || "A memory only we know").toUpperCase(),540,y);y+=42;
        ctx.fillStyle="#57465C";ctx.font="italic 500 38px Newsreader,Georgia,serif";y=wrapCanvasText(ctx,"“"+card.memoryLine+"”",540,y,860,50);}
      ctx.fillStyle="#A83E63";ctx.font="italic 600 46px Newsreader,Georgia,serif";
      ctx.fillText(card.senderName?"With love, "+card.senderName:"With love, via Surprise!!",540,1488);
      ctx.fillStyle="#8D7C92";ctx.font="500 25px 'DM Sans',sans-serif";
      ctx.fillText(formatCardDate(card.createdAt)+" · Surprise!! · usesurprise.cv",540,1552);
      var a=document.createElement("a");a.download="surprise-card-keepsake.png";a.href=canvas.toDataURL("image/png");a.click();
    };
    var iconReady=Promise.resolve();
    if(typeof window!=="undefined"&&window.SurpriseIcons){
      iconReady=new Promise(function(resolve){
        var img=new Image();
        img.onload=function(){motifImg=img;resolve();};
        img.onerror=function(){resolve();};
        img.src=window.SurpriseIcons.iconDataUri(window.SurpriseIcons.normalizeMotif(card.motif),"#2B1B2E");
      });
    }
    if(document.fonts&&document.fonts.ready){
      Promise.all([
        document.fonts.load("600 68px Fraunces"),document.fonts.load("500 42px Newsreader"),
        document.fonts.load("italic 500 42px Newsreader"),document.fonts.load("700 27px 'DM Sans'"),iconReady
      ]).catch(function(){}).then(render);
    }else iconReady.then(render);
  }
  function savedCards(){try{return JSON.parse(localStorage.getItem("surprise_saved_cards")||"[]");}catch(e){return[];}}
  function saveCardLocally(entry){
    var list=savedCards().filter(function(x){return x.slug!==entry.slug;});list.unshift(entry);
    try{localStorage.setItem("surprise_saved_cards",JSON.stringify(list.slice(0,50)));}catch(e){}
    return list;
  }
  function removeSavedCard(slug){var list=savedCards().filter(function(x){return x.slug!==slug;});try{localStorage.setItem("surprise_saved_cards",JSON.stringify(list));}catch(e){}return list;}

  var logic = {
    OCCASIONS: OCCASIONS, GROUPS: GROUPS, TONES: TONES, CARDS: CARDS,
    PALETTES: PALETTES, PALETTE_NAMES: PALETTE_NAMES, MOTIFS: MOTIFS, applyPalette: applyPalette,
    occasionById: occasionById, occasionForCreation: occasionForCreation, groupById: groupById, isWhatsAppGroup: isWhatsAppGroup,
    poolFor: poolFor, pickCombo: pickCombo, drawCard: drawCard, ensureOccasion: ensureOccasion, resetDrawBags: resetDrawBags, toneById: toneById, toneScore: toneScore,
    formatCardDate: formatCardDate, downloadKeepsake: downloadKeepsake, savedCards: savedCards,
    saveCardLocally: saveCardLocally, removeSavedCard: removeSavedCard
  };
  if (typeof module !== "undefined" && module.exports) module.exports = logic;
  if (typeof window !== "undefined") window.CardsLogic = logic;
  if (typeof document === "undefined") return;

  document.addEventListener("DOMContentLoaded", function () {
    var S = window.Surprise;
    if (!S) return;
    if (!document.getElementById("occasion-chips")) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var params = new URLSearchParams(location.search);
    var state = {
      occasion: occasionForCreation(params.get("occasion") || "new-year").id,
      group: groupById(params.get("group") || "friends").id,
      tone: toneById(params.get("tone") || "warm").id,
      card: null, flipped: false, lockDesign: false, data: null, shuffling: false, edited: false
    };
    var $ = function (id) { return document.getElementById(id); };

    function chipRow(el, items, activeId, onPick) {
      el.innerHTML = items.map(function (item) {
        return '<button type="button" class="type-chip' + (item.id === activeId ? " active" : "") +
          '" data-id="' + item.id + '" aria-pressed="' + (item.id === activeId) + '">' +
          '<span class="chip-icon" aria-hidden="true">' + window.SurpriseIcons.icon(item.icon) + "</span>" + S.esc(item.label) +
          (item.featured ? ' <span class="featured-tag">Featured</span>' : "") + "</button>";
      }).join("");
      Array.prototype.forEach.call(el.querySelectorAll(".type-chip"), function (btn) {
        btn.addEventListener("click", function () {
          onPick(btn.getAttribute("data-id"));
          var picked = el.querySelector(".type-chip.active");
          if (picked) { picked.classList.add("chip-picked"); setTimeout(function () { picked.classList.remove("chip-picked"); }, 420); }
        });
      });
    }
    function renderTones() {
      var el = $("tone-chips"); if (!el) return;
      chipRow(el, TONES, state.tone, function (id) { state.tone = id; renderTones(); draw(false); });
    }
    function personal() {
      return {
        recipientName: ($("card-recipient-name") || {}).value ? $("card-recipient-name").value.trim() : "",
        memoryLine: ($("card-memory-line") || {}).value ? $("card-memory-line").value.trim() : "",
        headline: ($("edit-headline") || {}).value ? $("edit-headline").value.trim() : (state.card ? state.card.headline : ""),
        message: ($("edit-message") || {}).value ? $("edit-message").value.trim() : (state.card ? state.card.message : "")
      };
    }
    function renderGroupChips() {
      var el = $("group-chips"); if (!el) return;
      var sections = [];
      GROUPS.forEach(function (g) { if (sections.indexOf(g.section) === -1) sections.push(g.section); });
      el.innerHTML = sections.map(function (section) {
        return '<span class="group-section-label">' + S.esc(section) + "</span>" +
          GROUPS.filter(function (g) { return g.section === section; }).map(function (g) {
            return '<button type="button" class="type-chip' + (g.id === state.group ? " active" : "") +
              '" data-id="' + g.id + '" aria-pressed="' + (g.id === state.group) + '">' +
              '<span class="chip-icon" aria-hidden="true">' + window.SurpriseIcons.icon(g.icon) + "</span>" + S.esc(g.label) + "</button>";
          }).join("");
      }).join("");
      Array.prototype.forEach.call(el.querySelectorAll(".type-chip"), function (btn) {
        btn.addEventListener("click", function () {
          state.group = btn.getAttribute("data-id"); state.flipped = false; renderChips(); draw(true);
          var picked = el.querySelector(".type-chip.active");
          if (picked) { picked.classList.add("chip-picked"); setTimeout(function () { picked.classList.remove("chip-picked"); }, 420); }
        });
      });
    }
    function renderChips() {
      chipRow($("occasion-chips"), OCCASIONS, state.occasion, function (id) {
        state.occasion = id; state.flipped = false; renderChips(); draw(true); updateSnow();
      });
      renderGroupChips();
    }
    function vendorFor(card) {
      if (!state.data || !card.combo.items.length) return null;
      return S.vendorById(state.data, card.combo.items[0].vendorId);
    }
    function updateGroupFields() {
      var group = groupById(state.group);
      var isGroup = !!group.whatsappGroup;
      if ($("make-it-title")) $("make-it-title").innerHTML = "3. " + window.SurpriseIcons.icon("heart") + (isGroup ? "Make it your group's" : "Make it theirs");
      if ($("make-it-hint")) $("make-it-hint").textContent = isGroup
        ? "Your WhatsApp group name, a feeling, and one memory the group shares turn this into your group's card."
        : "A name, a feeling, and one shared memory turn a ready-made card into their card.";
      if ($("card-recipient-label")) $("card-recipient-label").textContent = isGroup ? "WhatsApp group name" : "Their name";
      if ($("card-recipient-name")) $("card-recipient-name").placeholder = isGroup ? (group.namePlaceholder || "e.g. SS3 Class of 2026") : "e.g. Adaeze";
      if ($("card-memory-label")) $("card-memory-label").innerHTML = window.SurpriseIcons.icon("camera") + (isGroup ? "One memory this group shares" : "One memory only you two know");
      if ($("card-memory-line")) $("card-memory-line").placeholder = isGroup
        ? "e.g. That night the group stayed up helping everybody prepare"
        : "e.g. That rainy evening we shared one umbrella and still got soaked";
      if ($("card-memory-display-label")) $("card-memory-display-label").textContent = isGroup ? "A memory this group shares" : "A memory only we know";
    }
    function renderCard() {
      var card = state.card;
      if (!card) return;
      updateGroupFields();
      var p = card.palette;
      applyPalette($("card-flip"), p);
      $("card-motif").innerHTML = window.SurpriseIcons.motifIcon(card.motif);
      var mine = personal();
      $("card-occasion").textContent = card.occasion.label + " card · " + toneById(state.tone).label + " · for " + card.group.label;
      $("card-headline").textContent = mine.headline || card.headline;
      $("card-inside-headline").textContent = mine.headline || card.headline;
      $("card-message").textContent = mine.message || card.message;
      $("card-to-line").textContent = mine.recipientName ? "For " + mine.recipientName : (card.group.whatsappGroup ? "For our WhatsApp group" : "For someone special");
      var today = formatCardDate(new Date());
      $("card-date-line").textContent = today;
      $("card-postmark").innerHTML = "Surprise!!<br>" + S.esc(today);
      $("card-memory").hidden = !mine.memoryLine;
      $("card-memory-text").textContent = mine.memoryLine ? "\u201C" + mine.memoryLine + "\u201D" : "";
      $("card-flip").classList.toggle("flipped", state.flipped);
      $("flip-btn").innerHTML = window.SurpriseIcons.icon("eye") + (state.flipped ? "See card front" : "Flip to read inside");
      var vendor = vendorFor(card);
      $("combo-name").textContent = card.combo.name;
      $("combo-vendor").innerHTML = vendor ?
        'Suggested combo by <a href="/vendors/' + encodeURIComponent(vendor.slug || vendor.id) + '">' + S.esc(vendor.name) + "</a>" :
        "Suggested gift combo";
      $("combo-items").innerHTML = card.combo.items.map(function (item) {
        var src = S.imgSrc(item);
        return '<div class="combo-item">' +
          (src ? '<img src="' + src + '" alt="' + S.esc(item.name) + '" loading="lazy" decoding="async" width="200" height="110">' : '<div class="combo-item-art" aria-hidden="true">' + window.SurpriseIcons.icon("gift") + '</div>') +
          "<span>" + S.esc(item.name) + "</span></div>";
      }).join("");
      var pricePill = $("combo-price");
      if (pricePill) {
        var label = S.itemsPriceLabel(card.combo.items);
        pricePill.textContent = label.indexOf("WhatsApp") !== -1 ? "Price on request" : label;
      }
      var sendBtn = $("send-card-btn");
      if (sendBtn) sendBtn.textContent = card.group.whatsappGroup ? "Create free group card" : "Send free card";
      $("lock-btn").innerHTML = window.SurpriseIcons.icon(state.lockDesign ? "lock" : "unlock") + (state.lockDesign ? "Locked" : "Design");
      $("lock-btn").setAttribute("aria-pressed", state.lockDesign ? "true" : "false");
    }
    var drawSeq = 0;
    function draw(fresh) {
      if (!state.data) return;
      var seq = ++drawSeq;
      var occasion = state.occasion;
      ensureOccasion(occasion).then(function () {
        if (seq !== drawSeq || state.occasion !== occasion) return;
        drawNow(fresh);
      }).catch(function () { status("Cards are taking long to load. Check your connection and tap again."); });
    }
    function drawNow(fresh) {
      var previousHeadline = state.card ? state.card.headline : "";
      state.card = drawCard(state.occasion, state.group, state.data.products, {
        avoidIndex: !fresh && state.card ? state.card.messageIndex : null,
        lockDesign: state.lockDesign && !fresh,
        current: state.card, tone: state.tone
      });
      state.edited = false;
      if ($("edit-headline")) $("edit-headline").value = state.card.headline;
      if ($("edit-message")) $("edit-message").value = state.card.message;
      renderCard();
      if (!fresh) {
        var flip = $("card-flip");
        flip.classList.remove("card-refreshed");
        void flip.offsetWidth;
        flip.classList.add("card-refreshed");
        setTimeout(function () { flip.classList.remove("card-refreshed"); }, 520);
        status(state.card.headline === previousHeadline
          ? "New message found. Tap Flip to read inside."
          : "New words that fit: " + state.card.headline);
      }
    }
    function confetti() {
      if (reduced || (navigator.connection && navigator.connection.saveData)) return;
      var layer = $("confetti-layer");
      var colours = ["#C4577A", "#C9A24B", "#1E5B3A", "#2B1B2E", "#D14E78"];
      for (var i = 0; i < 24; i++) {
        var bit = document.createElement("span");
        bit.className = "confetti-bit";
        bit.style.left = (8 + Math.random() * 84) + "%";
        bit.style.background = colours[i % colours.length];
        bit.style.animationDelay = (Math.random() * 0.25) + "s";
        bit.style.transform = "rotate(" + Math.floor(Math.random() * 360) + "deg)";
        layer.appendChild(bit);
        (function (b) { setTimeout(function () { b.remove(); }, 1800); })(bit);
      }
    }
    function shuffle() {
      if (state.shuffling || !state.data) return;
      if (reduced) { draw(false); return; }
      if (!CARDS[state.occasion][state.group] || !CARDS[state.occasion][state.group].length) {
        ensureOccasion(state.occasion).then(function () { shuffle(); });
        return;
      }
      state.shuffling = true;
      state.flipped = false;
      var stage = $("card-stage");
      stage.classList.add("shuffling");
      var variants = CARDS[state.occasion][state.group];
      var ticks = 0;
      var timer = setInterval(function () {
        ticks++;
        var v = variants[Math.floor(Math.random() * variants.length)];
        $("card-headline").textContent = v[0];
        $("card-motif").innerHTML = window.SurpriseIcons.motifIcon(MOTIFS[state.occasion][Math.floor(Math.random() * MOTIFS[state.occasion].length)]);
        if (ticks >= 5) {
          clearInterval(timer);
          stage.classList.remove("shuffling");
          state.shuffling = false;
          draw(false);
        }
      }, 80);
    }
    function status(text) { $("card-status").textContent = text; }
    function copyText(text, done) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { status("Copy failed, long-press to copy."); });
      } else status("Copy is not supported on this browser.");
    }
    function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
      var words = text.split(" "), line = "", yy = y;
      words.forEach(function (word) {
        var test = line ? line + " " + word : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          ctx.fillText(line, x, yy); line = word; yy += lineHeight;
        } else line = test;
      });
      if (line) { ctx.fillText(line, x, yy); yy += lineHeight; }
      return yy;
    }
    function downloadPng() {
      var card = state.card; if (!card) return;
      var mine = personal();
      downloadKeepsake({
        headline: mine.headline, message: mine.message, memoryLine: mine.memoryLine,
        recipientName: mine.recipientName, senderName: "",
        palette: card.palette, motif: card.motif, createdAt: new Date(),
        memoryLabel: card.group.whatsappGroup ? "A memory this group shares" : "A memory only we know",
        occasionLabel: card.occasion.label + " card"
      });
      status("Keepsake image downloaded. Send it to your person, or keep it safe.");
    }

    var snowTimer = null;
    function updateSnow() {
      var canvas = $("cards-snow");
      if (!canvas) return;
      var conn = navigator.connection || {};
      var show = state.occasion === "new-year" && !reduced && !conn.saveData &&
        !/2g/.test(conn.effectiveType || "");
      canvas.style.display = show ? "block" : "none";
      if (snowTimer) { cancelAnimationFrame(snowTimer); snowTimer = null; }
      if (!show) return;
      var ctx = canvas.getContext("2d");
      var flakes = [];
      function resize() {
        canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
      }
      resize();
      for (var i = 0; i < 36; i++) flakes.push({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        r: 1 + Math.random() * 2.6, s: 0.4 + Math.random() * 1.1, drift: Math.random() * 1.2 - 0.6
      });
      (function tick() {
        if (document.hidden) { snowTimer = requestAnimationFrame(tick); return; }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(196,87,122,0.35)";
        flakes.forEach(function (f) {
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
          f.y += f.s; f.x += f.drift;
          if (f.y > canvas.height) { f.y = -4; f.x = Math.random() * canvas.width; }
          if (f.x > canvas.width) f.x = 0; if (f.x < 0) f.x = canvas.width;
        });
        snowTimer = requestAnimationFrame(tick);
      })();
    }

    $("shuffle-btn").addEventListener("click", function () {
      var btn = $("shuffle-btn");
      var label = btn.querySelector(".btn-label") || btn;
      btn.disabled = true;
      label.textContent = "Finding another…";
      shuffle();
      setTimeout(function () {
        btn.disabled = false;
        label.innerHTML = window.SurpriseIcons.icon("sparkles") + "Find words that fit";
      }, reduced ? 180 : 520);
    });
    $("flip-btn").addEventListener("click", function () {
      state.flipped = !state.flipped; renderCard();
    });
    $("card-flip").addEventListener("click", function () {
      state.flipped = !state.flipped; renderCard();
    });
    $("card-flip").addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); state.flipped = !state.flipped; renderCard(); }
    });
    $("lock-btn").addEventListener("click", function () {
      state.lockDesign = !state.lockDesign; renderCard();
      status(state.lockDesign ? "Design locked. New words will keep this design." : "Design unlocked.");
    });
    $("copy-btn").addEventListener("click", function () {
      if (!state.card) return;
      if (window.CardAuth && !window.CardAuth.user()) {
        window.CardAuth.requireAuth(function () { $("copy-btn").click(); });
        return;
      }
      var mine = personal();
      copyText(mine.headline + "\n\n" + mine.message + (mine.memoryLine ? "\n\n" + (state.card.group.whatsappGroup ? "A memory this group shares: " : "A memory only we know: ") + mine.memoryLine : "") + "\n\nFrom Surprise!! usesurprise.cv/cards",
        function () { status("Message copied."); });
    });
    $("share-btn").addEventListener("click", function () {
      if (!state.card) return;
      if (window.CardAuth && !window.CardAuth.user()) {
        window.CardAuth.requireAuth(function () { $("share-btn").click(); });
        return;
      }
      var mine = personal();
      var text = mine.headline + "\n\n" + mine.message + (mine.memoryLine ? "\n\n" + (state.card.group.whatsappGroup ? "A memory this group shares: " : "A memory only we know: ") + mine.memoryLine : "");
      var url = "https://usesurprise.cv/cards?occasion=" + state.occasion + "&group=" + state.group;
      if (navigator.share) {
        navigator.share({ title: state.card.group.whatsappGroup ? "A card for our WhatsApp group" : "Surprise!! occasion card", text: text, url: url }).catch(function () {});
      } else {
        copyText(text + "\n" + url, function () { status("Card text and link copied for sharing."); });
      }
    });
    $("download-btn").addEventListener("click", function () {
      if (window.CardAuth) window.CardAuth.requireAuth(downloadPng);
      else downloadPng();
    });
    var sendCardBtn = $("send-card-btn");
    if (sendCardBtn) sendCardBtn.addEventListener("click", function () {
      var go = function () {
        var mine = personal();
        try { localStorage.setItem("surprise_card_draft", JSON.stringify({
          occasion: state.occasion, group: state.group, tone: state.tone, recipientName: mine.recipientName,
          memoryLine: mine.memoryLine, headline: mine.headline, message: mine.message, savedAt: Date.now()
        })); } catch (e) {}
        location.href = "/send-card?occasion=" + encodeURIComponent(state.occasion) +
          "&group=" + encodeURIComponent(state.group) + "&tone=" + encodeURIComponent(state.tone);
      };
      if (window.CardAuth) window.CardAuth.requireAuth(go); else go();
    });

    renderChips();
    renderTones();
    ["card-recipient-name", "card-memory-line", "edit-headline", "edit-message"].forEach(function (id) {
      var el = $(id); if (!el) return;
      el.addEventListener("input", function () {
        if (id.indexOf("edit-") === 0) state.edited = true;
        renderCard();
      });
    });
    updateSnow();
    if (window.SEED) { state.data = window.SEED; draw(true); }
    S.loadData().then(function (data) {
      var hadCard = !!state.card;
      state.data = data;
      if (!hadCard) { draw(true); return; }
      if (state.card && state.card.combo) {
        state.card.combo.items = state.card.combo.items.map(function (item) {
          var live = (data.products || []).filter(function (p) {
            return String(p.id) === String(item.id) || (item.imageKey && p.imageKey === item.imageKey);
          })[0];
          return live || item;
        });
      }
      renderCard();
    });
  });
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
/* assets/card-auth.js */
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
    if (!session.refreshToken && expiry() && expiry() <= Date.now()) return null;
    return session.user;
  }
  function token() { return session && session.token ? session.token : ""; }
  function readStored() {
    try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; }
  }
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
      if (exp && exp <= Date.now()) { clearStale(); return false; }
      return !force && !!session;
      }).then(function (ok) { return ok; });
    };
    if (navigator.locks && navigator.locks.request) {
      refreshPromise = navigator.locks.request("surprise-card-refresh", doRefresh)
        .catch(function () { return doRefresh(); });
    } else {
      refreshPromise = doRefresh();
    }
    refreshPromise = refreshPromise.then(function (ok) { refreshPromise = null; return ok; });
    return refreshPromise;
  }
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

;
/* assets/send-card.js */
(function () {
  "use strict";
  var L = window.CardsLogic;
  if (!L) return;
  var $ = function (id) { return document.getElementById(id); };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var params = new URLSearchParams(location.search);
  var draft = null;
  try { draft = JSON.parse(localStorage.getItem("surprise_card_draft") || sessionStorage.getItem("surprise_card_draft") || "null"); } catch (e) {}
  if (draft && draft.savedAt && Date.now() - draft.savedAt > 7 * 24 * 60 * 60 * 1000) draft = null;
  var OCCASION_ID = L.occasionForCreation(params.get("occasion") ||
    (document.body && document.body.getAttribute("data-occasion")) ||
    (draft && draft.occasion) || "new-year").id;
  var OCCASION = L.occasionForCreation(OCCASION_ID);
  var MOTIF_SETS = {
    "new-year": ["fireworks", "sparkles", "star", "gift", "heart", "ribbon"],
    "birthday": ["cake", "balloon", "gift", "sparkles", "flower", "star"],
    "anniversary": ["hearts", "heart", "flower", "sparkles", "ribbon", "mail"],
    "congratulations": ["trophy", "star", "sparkles", "gift", "balloon", "heart"],
    "thank-you": ["pray", "flower", "heart", "sparkles", "mail", "star"],
    "just-because": ["mail", "flower", "heart", "sparkles", "gift", "sun"]
  };
  var MOTIFS = MOTIF_SETS[OCCASION_ID] || MOTIF_SETS["just-because"];
  var state = {
    group: L.groupById((draft && draft.group) || params.get("group") || "friends").id,
    tone: L.toneById((draft && draft.tone) || params.get("tone") || "warm").id,
    mode: "shuffle", // suggestions, always editable; or "custom"
    card: null, flipped: false, edited: false,
    customPalette: 1, customMotif: MOTIFS[0],
    createdUrl: "", draftReady: false
  };

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function wordCount(text) {
    return String(text || "").trim().split(/\s+/).filter(Boolean).length;
  }

  function currentCard() {
    return {
      headline: $("custom-headline").value.trim(),
      message: $("custom-message").value.trim(),
      memoryLine: $("memory-line").value.trim(),
      tone: state.tone,
      palette: L.PALETTES[state.customPalette],
      paletteName: L.PALETTE_NAMES[state.customPalette],
      motif: state.customMotif,
      isCustom: state.mode === "custom" || state.edited || !!$("memory-line").value.trim()
    };
  }

  function isGroup() { return L.isWhatsAppGroup(state.group); }
  function updateGroupFields() {
    var group = L.groupById(state.group);
    var groupCard = isGroup();
    if ($("recipient-label")) $("recipient-label").textContent = groupCard ? "WhatsApp group name" : "Their name";
    if ($("recipient-hint")) $("recipient-hint").textContent = groupCard
      ? "Shown on the card front."
      : "Shown on the card front.";
    $("recipient-name").placeholder = groupCard ? (group.namePlaceholder || "e.g. SS3 Class of 2026") : "e.g. Adaeze";
    if ($("memory-title")) $("memory-title").innerHTML = "3. " + window.SurpriseIcons.icon("camera") + (groupCard
      ? "Add one memory this group shares" : "Add one memory only you two know");
    if ($("memory-hint")) $("memory-hint").textContent = groupCard
      ? "Optional. One shared moment."
      : "Optional. One shared moment.";
    $("memory-line").placeholder = groupCard
      ? "e.g. That night the group stayed up helping everybody prepare"
      : ($("memory-line").getAttribute("data-person-placeholder") || $("memory-line").placeholder);
    if ($("send-memory-display-label")) $("send-memory-display-label").textContent = groupCard
      ? "A memory this group shares" : "A memory only we know";
  }
  function pulsePicked(containerId) {
    var host = $(containerId); if (!host) return;
    var btn = host.querySelector(".active"); if (!btn) return;
    btn.classList.remove("chip-picked"); void btn.offsetWidth; btn.classList.add("chip-picked");
    setTimeout(function () { btn.classList.remove("chip-picked"); }, 420);
  }
  function updateSummary() {
    var el = $("selected-summary"); if (!el) return;
    var next = !$("recipient-name").value.trim()
      ? (isGroup() ? "Next: add the group name" : "Next: add their name")
      : "Next: check the preview, then send";
    el.innerHTML = window.SurpriseIcons.icon("check-circle") +
      "<span>Selected: " + esc(OCCASION.label) + " \u00B7 " + esc(L.groupById(state.group).label) +
      " \u00B7 " + esc(L.toneById(state.tone).label) + " \u00B7 " +
      esc(state.customMotif.replace(/-/g, " ")) + " design</span><small>" + esc(next) + "</small>";
  }
  function renderPreview() {
    updateGroupFields();
    updateSummary();
    var card = currentCard();
    L.applyPalette($("send-card-flip"), card.palette);
    $("send-card-motif").innerHTML = window.SurpriseIcons.motifIcon(card.motif);
    $("send-card-occasion").textContent = OCCASION.label + " card · " + L.toneById(state.tone).label + " · for " + L.groupById(state.group).label;
    $("send-card-headline").textContent = card.headline || "Your headline";
    var to = $("recipient-name").value.trim();
    var from = $("sender-name").value.trim();
    $("send-card-to").textContent = to ? "For " + to : (isGroup() ? "For our WhatsApp group" : "For someone special");
    $("send-inside-headline").textContent = card.headline || "Your headline";
    $("send-card-message").textContent = card.message;
    $("send-card-memory").hidden = !card.memoryLine;
    $("send-memory-text").textContent = card.memoryLine ? "\u201C" + card.memoryLine + "\u201D" : "";
    var today = L.formatCardDate(new Date());
    $("send-card-date").textContent = today;
    $("send-inside-date").textContent = today;
    $("send-postmark").innerHTML = "Surprise!!<br>" + esc(today);
    updateProgress();
    $("send-card-from").textContent = from ? "With love, " + from : "With love, via Surprise!!";
    $("send-panel-headline").textContent = card.headline || "Your headline";
    $("send-panel-message").textContent = card.message + (card.memoryLine ? "\n\n" + (isGroup() ? "A memory this group shares: " : "A memory only we know: ") + card.memoryLine : "");
    $("send-card-flip").classList.toggle("flipped", state.flipped);
    $("send-flip-btn").textContent = state.flipped ? "See card front" : "Flip to read inside";
  }

  function saveDraft() {
    if (!state.draftReady) return;
    try {
      localStorage.setItem("surprise_card_draft", JSON.stringify({
        occasion: OCCASION_ID, group: state.group, tone: state.tone,
        recipientName: $("recipient-name").value,
        senderName: $("sender-name").value,
        memoryLine: $("memory-line").value,
        headline: $("custom-headline").value,
        message: $("custom-message").value,
        savedAt: Date.now()
      }));
    } catch (e) {}
  }

  var shuffleSeq = 0;
  function shuffle(feedback) {
    var seq = ++shuffleSeq;
    L.ensureOccasion(OCCASION_ID).then(function () {
      if (seq === shuffleSeq) shuffleNow(feedback);
    }).catch(function () {});
  }
  function shuffleNow(feedback) {
    var prev = state.card ? state.card.messageIndex : null;
    state.card = L.drawCard(OCCASION_ID, state.group, [], { avoidIndex: prev, tone: state.tone });
    state.customPalette = state.card.paletteIndex != null ? state.card.paletteIndex : state.card.designIndex % L.PALETTES.length;
    state.customMotif = state.card.motif;
    state.edited = false;
    $("custom-headline").value = state.card.headline;
    $("custom-message").value = state.card.message;
    state.flipped = false;
    renderDesignPickers();
    renderPreview();
    updateCounter();
    saveDraft();
    if (feedback) {
      var flip = $("send-card-flip");
      flip.classList.remove("card-refreshed");
      void flip.offsetWidth;
      flip.classList.add("card-refreshed");
      setTimeout(function () { flip.classList.remove("card-refreshed"); }, 520);
    }
  }
  function renderTones() {
    $("tone-chips").innerHTML = L.TONES.map(function (t) {
      return '<button type="button" class="type-chip' + (t.id === state.tone ? " active" : "") +
        '" data-id="' + t.id + '" aria-pressed="' + (t.id === state.tone) + '">' +
        '<span class="chip-icon" aria-hidden="true">' + window.SurpriseIcons.icon(t.icon) + "</span>" + esc(t.label) + "</button>";
    }).join("");
    Array.prototype.forEach.call($("tone-chips").querySelectorAll(".type-chip"), function (btn) {
      btn.addEventListener("click", function () {
        state.tone = btn.getAttribute("data-id");
        renderTones(); pulsePicked("tone-chips");
        if (state.mode === "shuffle") shuffle(); else renderPreview();
      });
    });
  }
  function updateProgress() {
    var whoDone = !!$("recipient-name").value.trim();
    var memoryDone = !!$("memory-line").value.trim();
    var wordsDone = wordCount($("custom-message").value) >= 30;
    var sent = !!state.createdUrl;
    var states = {
      "prog-who": whoDone ? "done" : "current",
      "prog-feel": whoDone ? "done" : "",
      "prog-memory": memoryDone ? "done" : "optional",
      "prog-words": whoDone && wordsDone ? "done" : "",
      "prog-send": sent ? "done" : (whoDone ? "current" : "")
    };
    Object.keys(states).forEach(function (id) {
      var el = $(id); if (!el) return;
      el.classList.remove("done", "current", "optional");
      if (states[id]) el.classList.add(states[id]);
      if (states[id] === "current") el.setAttribute("aria-current", "step");
      else el.removeAttribute("aria-current");
    });
    var left = 180 - $("memory-line").value.length;
    $("memory-counter").textContent = $("memory-line").value.trim()
      ? "Beautiful. That line makes this card unmistakably " + (isGroup() ? "your group's" : "theirs") + ". " + left + " characters left."
      : "One specific detail beats ten generic lines.";
  }
  function renderOccasions() {
    var host = $("occasion-chips-send");
    if (host) {
      host.innerHTML = L.OCCASIONS.map(function (o) {
        return '<button type="button" class="type-chip' + (o.id === OCCASION_ID ? " active" : "") +
          '" data-occasion="' + o.id + '" aria-pressed="' + (o.id === OCCASION_ID) + '">' +
          '<span class="chip-icon" aria-hidden="true">' + window.SurpriseIcons.icon(o.icon) + "</span>" + esc(o.label) +
          (o.featured ? ' <span class="featured-tag">Featured</span>' : "") + "</button>";
      }).join("");
      Array.prototype.forEach.call(host.querySelectorAll("[data-occasion]"), function (btn) {
        btn.addEventListener("click", function () {
          OCCASION_ID = btn.getAttribute("data-occasion");
          OCCASION = L.occasionForCreation(OCCASION_ID);
          MOTIFS = MOTIF_SETS[OCCASION_ID] || MOTIF_SETS["just-because"];
          state.customMotif = MOTIFS[0];
          try {
            var u = new URL(location.href); u.searchParams.set("occasion", OCCASION_ID);
            history.replaceState(null, "", u.pathname + u.search);
          } catch (e) {}
          renderOccasions(); pulsePicked("occasion-chips-send");
          if (state.mode === "shuffle") shuffle(); else { renderDesignPickers(); renderPreview(); }
          saveDraft();
        });
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-occasion-label]"), function (el) {
      el.textContent = OCCASION.label;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-occasion-icon]"), function (el) {
      el.innerHTML = window.SurpriseIcons.icon(OCCASION.icon);
    });
    document.title = "Send a free " + OCCASION.label + " card — Surprise!!";
  }
  function renderGroups() {
    var sections = [];
    L.GROUPS.forEach(function (g) { if (sections.indexOf(g.section) === -1) sections.push(g.section); });
    $("send-group-chips").innerHTML = sections.map(function (section) {
      return '<span class="group-section-label">' + esc(section) + "</span>" +
        L.GROUPS.filter(function (g) { return g.section === section; }).map(function (g) {
          return '<button type="button" class="type-chip' + (g.id === state.group ? " active" : "") +
            '" data-id="' + g.id + '" aria-pressed="' + (g.id === state.group) + '">' +
            '<span class="chip-icon" aria-hidden="true">' + window.SurpriseIcons.icon(g.icon) + "</span>" + esc(g.label) + "</button>";
        }).join("");
    }).join("");
    Array.prototype.forEach.call($("send-group-chips").querySelectorAll(".type-chip"), function (btn) {
      btn.addEventListener("click", function () {
        state.group = btn.getAttribute("data-id");
        renderGroups(); pulsePicked("send-group-chips");
        if (state.mode === "shuffle") shuffle(); else renderPreview();
      });
    });
  }

  function setMode(mode) {
    state.mode = mode;
    state.flipped = false;
    $("mode-shuffle").classList.toggle("active", mode === "shuffle");
    $("mode-custom").classList.toggle("active", mode === "custom");
    $("mode-shuffle").setAttribute("aria-pressed", mode === "shuffle");
    $("mode-custom").setAttribute("aria-pressed", mode === "custom");
    $("send-shuffle-btn").hidden = mode !== "shuffle";
    var modeBtn = mode === "shuffle" ? $("mode-shuffle") : $("mode-custom");
    modeBtn.classList.remove("chip-picked"); void modeBtn.offsetWidth; modeBtn.classList.add("chip-picked");
    if (mode === "custom" && !state.edited) {
      var wish = OCCASION.label === "Just Because" ? "Thinking of you" : "Happy " + OCCASION.label;
      if (OCCASION_ID === "thank-you") wish = "Thank you";
      $("custom-headline").value = wish + (isGroup() ? ", family" : ", with all my heart");
      $("custom-message").value = isGroup()
        ? "I just want everybody in this group to know how much your presence, prayers, laughter and support have meant. Thank you for showing up for one another in ways big and small. I pray this season brings every home here peace, good health, laughter and beautiful new beginnings. You are all deeply appreciated, today and always."
        : "I just want you to know how much your presence has meant to me. Thank you for your love, your kindness and every small way you made hard days easier. I pray this season brings you peace, good health, laughter and beautiful new beginnings. You are deeply appreciated, today and always.";
    }
    renderPreview();
    updateCounter();
  }

  function updateCounter() {
    var words = wordCount($("custom-message").value);
    var el = $("word-counter");
    if (words < 30) {
      el.textContent = words + " words. Add " + (30 - words) + " more heartfelt words (at least 30).";
      el.className = "word-counter bad";
    } else if (words > 120) {
      el.textContent = words + " words. A little long, keep it under 120 words.";
      el.className = "word-counter bad";
    } else {
      el.textContent = words + " words. Beautiful, that reads heartfelt.";
      el.className = "word-counter ok";
    }
  }

  function renderDesignPickers() {
    $("swatch-row").innerHTML = L.PALETTES.map(function (p, i) {
      return '<button type="button" class="swatch' + (i === state.customPalette ? " active" : "") +
        '" data-i="' + i + '" style="background:radial-gradient(circle at 78% 22%,' + p.accent + ' 0 18%,transparent 19%),linear-gradient(140deg,' + p.bg + ',' + p.bg2 + ')" aria-label="Card colour ' + L.PALETTE_NAMES[i] + '"></button>';
    }).join("");
    Array.prototype.forEach.call($("swatch-row").querySelectorAll(".swatch"), function (btn) {
      btn.addEventListener("click", function () {
        state.customPalette = Number(btn.getAttribute("data-i"));
        renderDesignPickers(); pulsePicked("swatch-row"); renderPreview();
      });
    });
    $("motif-row").innerHTML = MOTIFS.map(function (m) {
      return '<button type="button" class="motif-btn' + (m === state.customMotif ? " active" : "") +
        '" data-m="' + m + '" aria-label="Card design: ' + m.replace(/-/g, " ") + '" aria-pressed="' + (m === state.customMotif) + '">' + window.SurpriseIcons.motifIcon(m) + "</button>";
    }).join("");
    Array.prototype.forEach.call($("motif-row").querySelectorAll(".motif-btn"), function (btn) {
      btn.addEventListener("click", function () {
        state.customMotif = btn.getAttribute("data-m");
        renderDesignPickers(); pulsePicked("motif-row"); renderPreview();
      });
    });
  }

  function showError(text) {
    var el = $("send-error");
    el.textContent = text;
    el.hidden = !text;
    if (text) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  }

  function doCreateLink() {
    var card = currentCard();
    var payload = {
      occasion: OCCASION_ID,
      group: state.group,
      headline: card.headline,
      message: card.message,
      palette: card.paletteName,
      motif: card.motif,
      isCustom: card.isCustom,
      tone: card.tone,
      memoryLine: card.memoryLine,
      recipientName: $("recipient-name").value.trim(),
      senderName: $("sender-name").value.trim()
    };
    if (card.headline.length < 3) return showError("Give your card a headline.");
    var words = wordCount(card.message);
    if (words < 30) return showError("Your message needs at least 30 heartfelt words. It has " + words + " so far.");
    if (words > 120) return showError("Your message is a little long. Keep it under 120 words.");
    if (!payload.recipientName) return showError(isGroup() ? "Add your WhatsApp group name, for example SS3 Class of 2026." : "Add the name of the person receiving the card.");
    if (!payload.senderName && !(window.CardAuth && window.CardAuth.user() && window.CardAuth.user().name)) {
      return showError("Add your name so they know who sent the card.");
    }
    showError("");
    var btn = $("create-link-btn");
    btn.disabled = true;
    btn.textContent = "Creating your link…";
    (window.CardAuth && window.CardAuth.authFetch
      ? window.CardAuth.authFetch("/api/cards", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        })
      : fetch("/api/cards", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        })).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok) {
          if (r.status === 401 || body.code === "signup_required") {
            if (window.CardAuth) window.CardAuth.open("login", doCreateLink);
            throw new Error("Log in once more to send this card. You will stay signed in after that.");
          }
          if (body.code === "cards_setup_pending") {
            throw new Error("Card links are being set up right now. Your card is ready above, please try creating the link again soon.");
          }
          throw new Error(body.error || "Could not create your card link. Please try again.");
        }
        return body;
      });
    }).then(function (body) {
      state.createdUrl = body.url;
      try { localStorage.removeItem("surprise_card_draft"); sessionStorage.removeItem("surprise_card_draft"); } catch (e) {}
      if (window.CardAuth && window.CardAuth.updateName && payload.senderName) {
        window.CardAuth.updateName(payload.senderName);
      }
      $("success-link").textContent = body.url;
      var groupName = payload.recipientName;
      var waText = isGroup()
        ? "Hello everyone, I made our group " + (groupName ? "(" + groupName + ") " : "") + "a " + OCCASION.label + " card " +
          ". Open it here: " + body.url
        : "I made you a " + OCCASION.label + " card. Open it here: " + body.url;
      $("wa-share-btn").href = "https://wa.me/?text=" + encodeURIComponent(waText);
      $("wa-share-btn").textContent = isGroup() ? "Send to WhatsApp group" : "Send link on WhatsApp";
      if ($("success-copy")) $("success-copy").textContent = isGroup()
        ? "Drop it in the group. Every reply comes to your inbox below."
        : "Send it. Their reply comes to your inbox below.";
      $("success-panel").hidden = false;
      updateProgress();
      window.dispatchEvent(new Event("surprise-card-created"));
      if (window.SurpriseUpdateCheck) window.SurpriseUpdateCheck.check();
      $("success-status").textContent = "";
      $("success-panel").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    }).catch(function (err) {
      showError(err.message);
    }).then(function () {
      btn.disabled = false;
      btn.textContent = "Create my card link";
    });
  }

  function createLink() {
    if (window.CardAuth) window.CardAuth.requireAuth(doCreateLink);
    else doCreateLink();
  }

  function snow() {
    var canvas = $("send-snow");
    var conn = navigator.connection || {};
    if (!canvas || reduced || conn.saveData || /2g/.test(conn.effectiveType || "") || ["new-year"].indexOf(OCCASION_ID) === -1) return;
    var ctx = canvas.getContext("2d");
    var flakes = [];
    function size() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    size();
    window.addEventListener("resize", size);
    for (var i = 0; i < 36; i++) {
      flakes.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.4, s: 0.0006 + Math.random() * 0.0014, drift: Math.random() * Math.PI * 2 });
    }
    (function tick() {
      if (document.hidden) { requestAnimationFrame(tick); return; }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(196,87,122,.35)";
      flakes.forEach(function (f) {
        f.y += f.s;
        f.drift += 0.008;
        if (f.y > 1) { f.y = -0.02; f.x = Math.random(); }
        ctx.beginPath();
        ctx.arc((f.x + Math.sin(f.drift) * 0.008) * canvas.width, f.y * canvas.height, f.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(tick);
    })();
  }

  document.addEventListener("DOMContentLoaded", function () {
    $("memory-line").setAttribute("data-person-placeholder", $("memory-line").placeholder);
    renderOccasions();
    renderGroups();
    renderTones();
    renderDesignPickers();
    shuffle();
    if (draft) {
      if (draft.recipientName) $("recipient-name").value = draft.recipientName;
      if (draft.senderName) $("sender-name").value = draft.senderName;
      if (draft.memoryLine) $("memory-line").value = draft.memoryLine;
      if (draft.headline) { $("custom-headline").value = draft.headline; state.edited = true; }
      if (draft.message) { $("custom-message").value = draft.message; state.edited = true; }
    }
    setMode(params.get("mode") === "custom" ? "custom" : "shuffle");
    state.draftReady = true;
    renderPreview(); updateCounter(); saveDraft();
    snow();

    $("mode-shuffle").addEventListener("click", function () { setMode("shuffle"); });
    $("mode-custom").addEventListener("click", function () { setMode("custom"); });
    $("send-shuffle-btn").addEventListener("click", function () {
      var btn = $("send-shuffle-btn");
      btn.disabled = true;
      btn.textContent = "Finding another…";
      shuffle(true);
      setTimeout(function () {
        btn.disabled = false;
        btn.textContent = "Show me another that fits";
      }, reduced ? 180 : 520);
    });
    function flip() { state.flipped = !state.flipped; renderPreview(); }
    $("send-flip-btn").addEventListener("click", flip);
    $("send-card-flip").addEventListener("click", flip);
    $("send-card-flip").addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    });
    window.addEventListener("surprise-preserve-draft", saveDraft);
    ["custom-headline", "custom-message", "recipient-name", "sender-name", "memory-line"].forEach(function (id) {
      $(id).addEventListener("input", function () {
        if (id === "custom-headline" || id === "custom-message") state.edited = true;
        renderPreview(); updateCounter(); saveDraft();
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-memory-example]"), function (btn) {
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", function () {
        $("memory-line").value = btn.getAttribute("data-memory-example");
        Array.prototype.forEach.call(document.querySelectorAll("[data-memory-example]"), function (b) {
          b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", b === btn);
        });
        btn.classList.remove("chip-picked"); void btn.offsetWidth; btn.classList.add("chip-picked");
        renderPreview(); $("memory-line").focus();
      });
    });
    $("create-link-btn").addEventListener("click", createLink);
    function prefillFromAccount() {
      var u = window.CardAuth && window.CardAuth.user();
      if (u && u.name && !$("sender-name").value.trim()) {
        $("sender-name").value = u.name;
        renderPreview();
      }
    }
    if (window.CardAuth) window.CardAuth.onChange(prefillFromAccount);
    prefillFromAccount();
    $("copy-link-btn").addEventListener("click", function () {
      var done = function () { $("success-status").textContent = isGroup() ? "Link copied. Drop it in your WhatsApp group." : "Link copied. Send it to your person."; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(state.createdUrl).then(done, done);
      } else done();
    });
    $("share-link-btn").addEventListener("click", function () {
      var shareText = isGroup()
        ? "Hello everyone, I made our group a " + OCCASION.label + " card. Open it here:"
        : "I made you a " + OCCASION.label + " card. Open it here:";
      if (navigator.share) {
        navigator.share({ title: isGroup() ? "A " + OCCASION.label + " card for our group" : "A " + OCCASION.label + " card for you", text: shareText, url: state.createdUrl }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(shareText + " " + state.createdUrl).then(function () {
          $("success-status").textContent = "Share text copied. Paste it anywhere.";
        });
      }
    });
    $("create-another-btn").addEventListener("click", function () {
      $("success-panel").hidden = true;
      $("recipient-name").value = "";
      $("memory-line").value = "";
      state.createdUrl = "";
      if (state.mode === "shuffle") shuffle(); else renderPreview();
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  });
})();

;
/* assets/my-cards.js */
(function () {
  "use strict";
  var L = window.CardsLogic;
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDateTime(v) {
    if (!v) return "";
    var d = new Date(v);
    if (isNaN(d)) return "";
    return d.toLocaleDateString("en-NG", { day: "numeric", month: "short" }) + ", " +
      d.toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit" });
  }
  function paletteFor(name) {
    if (!L) return null;
    var i = L.PALETTE_NAMES.indexOf(name);
    return L.PALETTES[i === -1 ? 0 : i];
  }
  var sentCards = [];
  var accountSaved = null; // null = not loaded / sync unavailable
  var savedSyncNote = "";
  var pendingDelete = null;
  var inboxFilter = "all";
  var inboxQuery = "";
  function replyEntries(card) {
    var list = Array.isArray(card.replies) && card.replies.length ? card.replies.slice() : [];
    if (!list.length && card.reaction) list = [{
      id: card.slug + "-legacy-" + (card.reactedAt || "1"), reaction: card.reaction,
      reply: card.reactionReply || "", name: card.reactionName || "", reactedAt: card.reactedAt || null
    }];
    return list.map(function (r) {
      return { id: String(r.id || (card.slug + "-" + (r.reactedAt || ""))), reaction: r.reaction || "",
        reply: r.reply || "", name: r.name || "", reactedAt: r.reactedAt || null, card: card };
    });
  }
  function readReplyIds() {
    try { return JSON.parse(localStorage.getItem("surprise_reply_read_ids") || "[]"); } catch (e) { return []; }
  }
  function markRepliesRead(ids) {
    var set = {};
    readReplyIds().forEach(function (id) { set[id] = true; });
    (ids || []).forEach(function (id) { set[id] = true; });
    try { localStorage.setItem("surprise_reply_read_ids", JSON.stringify(Object.keys(set).slice(-1000))); } catch (e) {}
  }
  function renderInbox() {
    var host = document.getElementById("replies-inbox-list");
    if (!host) return;
    var read = {};
    readReplyIds().forEach(function (id) { read[id] = true; });
    var all = [];
    sentCards.forEach(function (c) { all = all.concat(replyEntries(c)); });
    all.sort(function (a,b) { return String(b.reactedAt || "").localeCompare(String(a.reactedAt || "")); });
    var unread = all.filter(function (e) { return !read[e.id]; }).length;
    var badge = document.getElementById("replies-unread-count");
    if (badge) badge.textContent = unread ? unread + " new" : "All read";
    var q = inboxQuery.trim().toLowerCase();
    var filtered = all.filter(function (e) {
      var c = e.card;
      if (inboxFilter === "replies" && !e.reply) return false;
      if (inboxFilter === "reactions" && !e.reaction) return false;
      if (inboxFilter === "group" && !(L && L.isWhatsAppGroup(c.group))) return false;
      if (!q) return true;
      var hay = [e.name,e.reply,c.recipientName,c.headline,c.senderName,
        L ? L.occasionById(c.occasion).label : "", L ? L.groupById(c.group).label : ""].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    if (!filtered.length) {
      host.innerHTML = '<div class="inbox-empty"><span>' + window.SurpriseIcons.icon("inbox") + '</span><strong>No replies here yet</strong><small>Reactions and messages will appear here.</small></div>';
      return;
    }
    var groups = [], bySlug = {};
    filtered.forEach(function (e) {
      if (!bySlug[e.card.slug]) { bySlug[e.card.slug] = { card: e.card, entries: [] }; groups.push(bySlug[e.card.slug]); }
      bySlug[e.card.slug].entries.push(e);
    });
    host.innerHTML = groups.map(function (g) {
      var c = g.card;
      var isGroup = L && L.isWhatsAppGroup(c.group);
      return '<article class="inbox-card">' +
        '<div class="inbox-card-head"><span class="inbox-motif">' + window.SurpriseIcons.motifIcon(c.motif || "mail") + '</span><div>' +
        '<strong>' + esc(c.recipientName || "Recipient") + '</strong>' +
        '<small>' + esc(L ? L.occasionById(c.occasion).label : c.occasion) + ' · ' +
        esc(isGroup ? "WhatsApp · " + L.groupById(c.group).label : L.groupById(c.group).label) +
        ' · ' + (c.openedAt ? "Opened " + esc(fmtDateTime(c.openedAt)) : "Not opened") +
        ' · ' + c.views + (c.views === 1 ? " open" : " opens") + '</small>' +
        '<small>“' + esc(c.headline || "") + '”</small></div>' +
        '<a class="btn btn-ghost btn-small" data-inbox-open="' + esc(c.slug) + '" href="' + esc(c.url) + '">Open card</a></div>' +
        g.entries.map(function (e) {
          var isNew = !read[e.id];
          return '<div class="inbox-reply' + (isNew ? " unread" : "") + '">' +
            '<span class="inbox-avatar">' + esc((e.name || "?").trim().charAt(0).toUpperCase() || "?") + '</span>' +
            '<div class="inbox-bubble"><div><strong>' + esc(e.name || (isGroup ? "Group member" : c.recipientName || "Recipient")) + '</strong> ' +
            '<span class="inbox-reaction">' + window.SurpriseIcons.reactionIcon(e.reaction) + '</span>' +
            (isNew ? '<span class="inbox-new">New</span>' : "") + '</div>' +
            (e.reply ? '<p>“' + esc(e.reply) + '”</p>' : '<p class="inbox-no-text">Reacted to your card</p>') +
            '<small>' + esc(fmtDateTime(e.reactedAt)) + '</small></div></div>';
        }).join("") + '</article>';
    }).join("");
    Array.prototype.forEach.call(host.querySelectorAll("[data-inbox-open]"), function (a) {
      a.addEventListener("click", function () {
        var slug = a.getAttribute("data-inbox-open");
        markRepliesRead(all.filter(function (e) { return e.card.slug === slug; }).map(function (e) { return e.id; }));
      });
    });
  }
  var deleteBusy = false;
  var lastTrigger = null;
  function ensureDeleteModal() {
    var modal = document.getElementById("card-delete-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "card-delete-modal";
    modal.className = "dash-modal-overlay";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="dash-modal" role="dialog" aria-modal="true" aria-labelledby="card-delete-title">' +
      '<div class="dash-modal-head"><h2 id="card-delete-title">Delete this card?</h2>' +
      '<button class="dash-modal-x" type="button" data-delete-close aria-label="Close">' + window.SurpriseIcons.icon("x") + '</button></div>' +
      '<div class="dash-modal-body">' +
      '<div class="notice error" id="card-delete-error" role="alert" hidden></div>' +
      '<p id="card-delete-text"></p>' +
      '<p>The card link will stop working for everyone. If they already saved the keepsake image, that image stays theirs. This cannot be undone.</p>' +
      '</div><div class="dash-modal-footer">' +
      '<button class="btn btn-ghost" type="button" data-delete-close>Keep card</button>' +
      '<span style="flex:1"></span>' +
      '<button class="btn btn-danger" type="button" id="card-delete-confirm">Yes, delete</button>' +
      "</div></div>";
    document.body.appendChild(modal);
    Array.prototype.forEach.call(modal.querySelectorAll("[data-delete-close]"), function (b) {
      b.addEventListener("click", closeDeleteModal);
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeDeleteModal();
    });
    modal.querySelector("#card-delete-confirm").addEventListener("click", confirmDelete);
    modal.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeDeleteModal(); return; }
      if (e.key !== "Tab") return;
      var focusables = Array.prototype.filter.call(
        modal.querySelectorAll("button"), function (el) { return !el.disabled; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    return modal;
  }
  function openDeleteModal(card, trigger) {
    pendingDelete = card;
    lastTrigger = trigger || null;
    var modal = ensureDeleteModal();
    modal.querySelector("#card-delete-text").textContent =
      "Delete \u201C" + (card.headline || "this card") + "\u201D for " +
      (card.recipientName || "your recipient") + "?";
    var err = modal.querySelector("#card-delete-error");
    err.hidden = true; err.textContent = "";
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var keep = modal.querySelector("[data-delete-close].btn");
    if (keep) keep.focus();
  }
  function closeDeleteModal() {
    if (deleteBusy) return;
    var modal = document.getElementById("card-delete-modal");
    if (modal) modal.hidden = true;
    document.body.classList.remove("modal-open");
    pendingDelete = null;
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
    lastTrigger = null;
  }
  function confirmDelete() {
    if (!pendingDelete || deleteBusy) return;
    var card = pendingDelete;
    var modal = ensureDeleteModal();
    var btn = modal.querySelector("#card-delete-confirm");
    deleteBusy = true;
    btn.disabled = true;
    btn.textContent = "Deleting…";
    window.CardAuth.authFetch("/api/cards?slug=" + encodeURIComponent(card.slug), {
      method: "DELETE",
      headers: { Accept: "application/json" }
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok) throw new Error(body.error || "Could not delete this card. Please try again.");
        return body;
      });
    }).then(function () {
      sentCards = sentCards.filter(function (c) { return c.slug !== card.slug; });
      deleteBusy = false;
      btn.disabled = false;
      btn.textContent = "Yes, delete";
      closeDeleteModal();
      var row = document.querySelector("[data-delete-card]");
      var host = row && row.closest(".my-card,.inbox-card,article");
      if (host) { host.classList.add("ux-collapsing"); setTimeout(function () { renderSentList("Card deleted. Its link no longer works."); }, 380); }
      else renderSentList("Card deleted. Its link no longer works.");
    }).catch(function (err) {
      deleteBusy = false;
      btn.disabled = false;
      btn.textContent = "Yes, delete";
      var box = modal.querySelector("#card-delete-error");
      box.textContent = err.message;
      box.hidden = false;
    });
  }
  function renderSentList(message) {
    var list = document.getElementById("my-sent-list");
    if (!list) return;
    var cards = sentCards;
    var note = message ? '<p class="my-card-meta" role="status">' + esc(message) + "</p>" : "";
    renderInbox();
    if (!cards.length) {
      list.innerHTML = note + '<p class="my-card-meta">No cards sent yet.</p>';
      return;
    }
    list.innerHTML = note + cards.map(function (c, i) {
      return '<div class="my-card-row"><div><strong>' + esc(c.headline) + '</strong>' +
        '<div class="my-card-meta">' + esc(L ? L.occasionById(c.occasion).label : "Surprise") +
        (L && L.isWhatsAppGroup(c.group) ? " · WhatsApp group · " + esc(L.groupById(c.group).label) : "") +
        " · For " + esc(c.recipientName) + " · " + esc(L.formatCardDate(c.createdAt)) +
        " · " + c.views + (c.views === 1 ? " open" : " opens") +
        (c.memoryLine ? " · with your memory line" : "") + '</div>' +
        '<div class="my-card-meta">' + (c.openedAt
          ? "Opened " + esc(fmtDateTime(c.openedAt))
          : "Not opened yet") + '</div>' +
        (replyEntries(c).length ? '<div class="my-card-meta">' + window.SurpriseIcons.icon("inbox") + replyEntries(c).length +
          (replyEntries(c).length === 1 ? " reply" : " replies") + ' · latest ' + window.SurpriseIcons.reactionIcon(c.reaction) +
          (c.reactionName ? " from " + esc(c.reactionName) : "") + '</div>' : "") +
        '</div>' +
        '<div class="my-card-actions">' +
        '<a class="btn btn-rose btn-small" href="' + esc(c.url) + '">Open</a>' +
        '<button type="button" class="btn btn-ghost btn-small" data-copy-card="' + i + '">Copy link</button>' +
        '<button type="button" class="btn btn-ghost btn-small" data-keepsake="' + i + '">Keepsake</button>' +
        '<button type="button" class="btn btn-danger btn-small" data-delete-card="' + i + '">Delete</button>' +
        "</div></div>";
    }).join("");
    Array.prototype.forEach.call(list.querySelectorAll("[data-copy-card]"), function (b) {
      b.addEventListener("click", function () {
        var url = cards[Number(b.getAttribute("data-copy-card"))].url;
        if (navigator.clipboard) navigator.clipboard.writeText(url);
        b.innerHTML = window.SurpriseIcons.icon("check") + "Copied";
      });
    });
    Array.prototype.forEach.call(list.querySelectorAll("[data-keepsake]"), function (b) {
      b.addEventListener("click", function () {
        var c = cards[Number(b.getAttribute("data-keepsake"))];
        L.downloadKeepsake({
          headline: c.headline, message: c.message, memoryLine: c.memoryLine,
          recipientName: c.recipientName, senderName: c.senderName,
          palette: paletteFor(c.palette), motif: c.motif, createdAt: c.createdAt,
          memoryLabel: L && L.isWhatsAppGroup(c.group) ? "A memory this group shares" : "A memory only we know",
          occasionLabel: (L ? L.occasionById(c.occasion).label : "Surprise") + " card"
        });
      });
    });
    Array.prototype.forEach.call(list.querySelectorAll("[data-delete-card]"), function (b) {
      b.addEventListener("click", function () {
        openDeleteModal(cards[Number(b.getAttribute("data-delete-card"))], b);
      });
    });
  }
  function mergedSaved() {
    var local = L ? L.savedCards() : [];
    var bySlug = {};
    local.forEach(function (c) { bySlug[c.slug] = Object.assign({}, c, { synced: false }); });
    (accountSaved || []).forEach(function (c) {
      bySlug[c.slug] = Object.assign({}, bySlug[c.slug] || {}, c, { synced: true });
    });
    return Object.keys(bySlug).map(function (k) { return bySlug[k]; });
  }
  function syncSavedToAccount() {
    if (!window.CardAuth || !window.CardAuth.user()) return Promise.resolve();
    return window.CardAuth.authFetch("/api/cards?action=saved", {
      headers: { Accept: "application/json" }
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok) throw body;
        accountSaved = body.cards || [];
        savedSyncNote = "Synced to your account.";
        var localOnly = (L ? L.savedCards() : []).filter(function (c) {
          return !accountSaved.some(function (a) { return a.slug === c.slug; });
        });
        return Promise.all(localOnly.map(function (c) {
          return window.CardAuth.authFetch("/api/cards?action=saved", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ slug: c.slug })
          }).then(function (r2) {
            if (r2.ok) accountSaved.unshift(Object.assign({}, c, { synced: true }));
          }).catch(function () {});
        }));
      });
    }).catch(function (body) {
      accountSaved = null;
      savedSyncNote = body && body.code === "saved_cards_setup_pending"
        ? "On this device only for now."
        : "Sync unavailable. Kept on this device.";
    }).then(function () { renderSavedSection(); });
  }
  function renderSavedSection() {
    var host = document.getElementById("my-saved-list");
    if (!host) return;
    var saved = mergedSaved();
    var user = window.CardAuth && window.CardAuth.user();
    if (!saved.length && !user) { host.innerHTML = ""; return; }
    var html = '<h2>Cards kept for you</h2><p class="my-card-meta">' +
      esc(savedSyncNote || (user
        ? "Cards you keep sync to your account."
        : "Kept on this device only. Log in to sync them to your account and other devices.")) + "</p>";
    if (!saved.length) html += '<p class="my-card-meta">No kept cards yet.</p>';
    html += saved.map(function (c) {
      return '<div class="my-card-row"><div><strong>' + esc(c.headline || "Your card") + '</strong>' +
        '<div class="my-card-meta">From ' + esc(c.senderName || "someone") + " · " +
        esc(L.formatCardDate(c.createdAt)) + " · " +
        (c.synced ? "Synced to account" : "This device only") + '</div></div>' +
        '<div class="my-card-actions"><a class="btn btn-rose btn-small" href="' + esc(c.url || ("https://usesurprise.cv/c/" + c.slug)) + '">Open</a>' +
        '<button type="button" class="btn btn-ghost btn-small" data-remove-saved="' + esc(c.slug) + '">Remove</button></div></div>';
    }).join("");
    host.innerHTML = html;
    Array.prototype.forEach.call(host.querySelectorAll("[data-remove-saved]"), function (b) {
      b.addEventListener("click", function () {
        var slug = b.getAttribute("data-remove-saved");
        if (L) L.removeSavedCard(slug);
        accountSaved = (accountSaved || []).filter(function (c) { return c.slug !== slug; });
        renderSavedSection();
        if (window.CardAuth && window.CardAuth.user()) {
          window.CardAuth.authFetch("/api/cards?action=saved&slug=" + encodeURIComponent(slug), {
            method: "DELETE", headers: { Accept: "application/json" }
          }).catch(function () {});
        }
      });
    });
  }
  function render() {
    var host = document.getElementById("my-cards");
    if (!host) return;
    var saved = L ? L.savedCards() : [];
    var user = window.CardAuth && window.CardAuth.user();
    var html = '<div id="my-saved-list"></div>';
    if (user) {
      html += '<section class="replies-inbox" id="replies-inbox">' +
        '<div class="inbox-title"><span>' + window.SurpriseIcons.icon("inbox") + '</span><div><h2>Replies inbox</h2><small>Every reaction and message</small></div>' +
        '<span class="inbox-count" id="replies-unread-count">…</span></div>' +
        '<div class="inbox-tools"><input id="inbox-search" type="search" placeholder="Search name, group, reply…" aria-label="Search replies">' +
        '<button type="button" class="btn btn-ghost btn-small" id="inbox-mark-read">Mark all read</button></div>' +
        '<div class="inbox-filters" role="group" aria-label="Filter replies">' +
        [["all","","All"],["replies","message","Replies"],["reactions","heart","Reactions"],["group","users","Group cards"]].map(function (f) {
          return '<button type="button" data-inbox-filter="' + f[0] + '" class="' + (inboxFilter === f[0] ? "active" : "") + '" aria-pressed="' + (inboxFilter === f[0]) + '">' + (f[1] ? window.SurpriseIcons.icon(f[1]) : "") + f[2] + '</button>';
        }).join("") + '</div><div id="replies-inbox-list"><p class="my-card-meta">Loading replies…</p></div></section>' +
        '<h2 style="margin-top:26px">Cards you sent</h2>' +
        '<div id="my-sent-list"><p class="my-card-meta">Loading…</p></div>';
    } else if (!saved.length) {
      html += '<h2>' + window.SurpriseIcons.icon("inbox") + 'Replies inbox</h2><p class="my-card-meta">Log in to see every reply.</p>';
    }
    host.innerHTML = html;
    var search = document.getElementById("inbox-search");
    if (search) {
      search.value = inboxQuery;
      search.addEventListener("input", function () { inboxQuery = search.value; renderInbox(); });
    }
    Array.prototype.forEach.call(host.querySelectorAll("[data-inbox-filter]"), function (b) {
      b.addEventListener("click", function () {
        inboxFilter = b.getAttribute("data-inbox-filter");
        Array.prototype.forEach.call(host.querySelectorAll("[data-inbox-filter]"), function (x) {
          x.classList.toggle("active", x === b); x.setAttribute("aria-pressed", x === b);
        });
        renderInbox();
      });
    });
    var mark = document.getElementById("inbox-mark-read");
    if (mark) mark.addEventListener("click", function () {
      var ids = [];
      sentCards.forEach(function (c) { replyEntries(c).forEach(function (e) { ids.push(e.id); }); });
      markRepliesRead(ids); renderInbox();
    });
    renderSavedSection();
    if (!user) return;
    syncSavedToAccount();
    window.CardAuth.authFetch("/api/cards?action=mine", {
      headers: { Accept: "application/json" }
    }).then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (body) {
        sentCards = body.cards || [];
        renderSentList("");
      }).catch(function () {
        var list = document.getElementById("my-sent-list");
        if (list) list.innerHTML = '<p class="my-card-meta">Could not load.</p>';
        var inbox = document.getElementById("replies-inbox-list");
        if (inbox) inbox.innerHTML = '<p class="my-card-meta">Could not load replies.</p>';
      });
  }
  document.addEventListener("DOMContentLoaded", function () {
    render();
    if (window.CardAuth) window.CardAuth.onChange(render);
    window.addEventListener("surprise-card-created", function () { setTimeout(render, 400); });
  });
  window.SurpriseMyCards = { render: render };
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
