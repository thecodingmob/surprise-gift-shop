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
      var raw = sessionStorage.getItem(DATA_CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.at || Date.now() - parsed.at > DATA_CACHE_TTL) return null;
      return parsed.data ? parsed : null;
    } catch (e) { return null; }
  }
  function clearPublicDataCache() {
    cache = null;
    try { sessionStorage.removeItem(DATA_CACHE_KEY); } catch (e) {}
  }
  function storePublicData(data) {
    cache = publicData(data || { vendors: [], products: [], combos: [] });
    try {
      sessionStorage.setItem(DATA_CACHE_KEY, JSON.stringify({ at: Date.now(), data: cache }));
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
    return fetch(url, { headers: { Accept: "application/json" }, cache: fresh ? "no-store" : "default" })
      .then(function (r) { if (!r.ok) throw new Error("data"); return r.json(); })
      .then(function (live) {
        window.SURPRISE_CONFIGURED = !!(live && live.configured);
        if (live && live.configured && live.vendors && live.vendors.length &&
            ((live.products && live.products.length) || (live.combos && live.combos.length))) {
          return storePublicData(live);
        }
        return fallback();
      })
      .catch(function () { return fallback(); });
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
        fetchPublicData(true).then(function (freshData) {
          if (JSON.stringify(freshData) !== before && options.onUpdate) options.onUpdate(freshData);
        }).catch(function () {});
      }
      return Promise.resolve(cache);
    }
    return fetchPublicData(forceFresh).then(function (data) {
      if (!forceFresh && options.onUpdate) {
        var before = JSON.stringify(data);
        setTimeout(function () {
          fetchPublicData(true).then(function (freshData) {
            if (JSON.stringify(freshData) !== before) options.onUpdate(freshData);
          }).catch(function () {});
        }, 1200);
      }
      return data;
    });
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
    if (path === "christmas") return "christmas.html";
    if (["send-card","send-card.html","send-christmas-card","send-christmas-card.html","send-boxing-day-card","send-boxing-day-card.html"].indexOf(path) !== -1) return "send-card.html";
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
  function vendorOrderLink(vendor) {
    return waLink(vendorWaNumber(vendor), vendorMessage(vendor, "I want to order from " + vendor.name +
      ". Please send me prices and delivery details.\nRecipient city/area: "));
  }

  function comboCard(data, combo) {
    var vendor = vendorById(data, combo.vendorId);
    var names = (combo.items || []).map(function (id) {
      var p = productById(data, id);
      return p ? p.name : null;
    }).filter(Boolean);
    if (!names.length && combo.itemNames) names = combo.itemNames;
    var number = vendorWaNumber(vendor);
    var msg = vendorMessage(vendor, "I want the " + combo.name + " combo" +
      (vendor ? " from " + vendor.name : "") + "." + priceLine(comboPrice(data, combo)) + "\nRecipient city/area: ");
    return '<article class="card"><div class="photo"><img src="' + esc(imgSrc(combo)) + '" alt="' + esc(combo.name) + ' gift combo" loading="lazy" decoding="async">' +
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
    return '<article class="card"><div class="photo"><img src="' + esc(imgSrc(product)) + '" alt="' + esc(product.name) + '" loading="lazy" decoding="async">' +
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
        '<img src="' + esc(imgSrc(product)) + '" alt="' + esc(product.name) + ' from ' + esc(vendor.name) + '"' +
        (index === 0 ? ' fetchpriority="high"' : index === 1 ? '' : ' loading="lazy"') + ' decoding="async">' +
        '<span>' + esc(vendor.name) + '</span></a>';
    }).join("");
  }
  function homeVendorCard(data, vendor) {
    var st = vendorStats(data, vendor);
    var representative = vendorRepresentative(data, vendor);
    var image = representative ? imgSrc(representative) : "";
    return '<article class="card profile-card home-vendor-card">' +
      (image
        ? '<a class="home-vendor-photo" href="' + profileUrl(vendor) + '"><img src="' + esc(image) + '" alt="Gift from ' + esc(vendor.name) + '" loading="lazy" decoding="async"></a>'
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
      '<img src="' + esc(imgSrc(combo)) + '" alt="' + esc(combo.name) + ' by ' + esc(vendor.name) + '" loading="lazy" decoding="async">' +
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
      '<img src="' + esc(imgSrc(product)) + '" alt="' + esc(product.name) + ' by ' + esc(vendor.name) + '" loading="lazy" decoding="async">' +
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
    profileUrl: profileUrl, vendorOrderLink: vendorOrderLink,
    vendorWaNumber: vendorWaNumber, vendorMessage: vendorMessage,
    VENDOR_GREETING: VENDOR_GREETING, DEFAULT_WA: DEFAULT_WA, DEMO_KEY: DEMO_KEY
  };

  document.addEventListener("DOMContentLoaded", renderChrome);
})();

;
/* assets/shuffle.js */
(function () {
  "use strict";

  var TYPES = [
    { id: "any", label: "Any surprise", icon: "gift", ids: null, keywords: [],
      names: ["Fate Decided", "The Lucky Mix", "Surprise Me Special", "Destiny Combo"] },
    { id: "her", label: "For Her", icon: "bouquet",
      ids: ["p01","p04","p05","p07","p09","p13","p15","p17","p26","p27","p28","p31","p32","p36","p39","p42"],
      keywords: ["handbag","crop","beanie","bracelet","scarf","tumbler","teddy","perfume"],
      names: ["Her Glow Mix", "Soft Girl Shuffle", "Pretty Little Surprise", "Her Birthday Glow"] },
    { id: "him", label: "For Him", icon: "cap",
      ids: ["p02","p03","p06","p10","p11","p12","p14","p21","p25","p30","p41"],
      keywords: ["pour homme","jersey","necklace","riggs","fogg","flask","beanie"],
      names: ["His Fresh Mix", "King Energy Combo", "For Him Shuffle", "Sharp Guy Surprise"] },
    { id: "birthday", label: "Birthday", icon: "cake",
      ids: ["p01","p07","p16","p17","p27","p32","p33","p34","p37","p38","p42","p44"],
      keywords: ["teddy","panda","handbag","perfume","tumbler","bracelet"],
      names: ["Birthday Blowout", "Cake Day Combo", "Happy Day Shuffle", "Birthday Royalty"] },
    { id: "selfcare", label: "Self-care", icon: "bath",
      ids: ["p08","p09","p13","p15","p18","p19","p22","p29","p40","p43"],
      keywords: ["dove","nivea","fan","heating","blender","spray"],
      names: ["Self-Care Reset", "Soft Life Combo", "Pamper Shuffle", "Gentle Day Surprise"] },
    { id: "tech", label: "Tech lover", icon: "headphones",
      ids: ["p16","p18","p21","p23","p24","p27","p29","p41"],
      keywords: ["smartwatch","ring light","fan","flask","tumbler","sunglasses"],
      names: ["Tech Lover Mix", "Gadget Shuffle", "Creator Combo", "Smart Surprise"] },
    { id: "travel", label: "Travel", icon: "suitcase",
      ids: ["p18","p21","p27","p35","p39","p40","p41","p43"],
      keywords: ["luggage","sunglasses","flask","blender","fan","handbag"],
      names: ["Travel Ready Mix", "Trip Mode Combo", "Wander Shuffle", "Jet-Set Surprise"] },
    { id: "biglove", label: "Big love", icon: "heart",
      ids: ["p07","p32","p33","p34","p37","p38","p39","p44"],
      keywords: ["giant","teddy","panda","handbag","perfume"],
      names: ["Big Love Mix", "Grand Gesture Combo", "All My Heart Shuffle", "Go Big Surprise"] },
    { id: "sweet", label: "Sweet & simple", icon: "candy",
      ids: ["p01","p03","p09","p19","p20","p28","p42","p44"],
      keywords: ["teddy","bracelet","beanie","spray","patches","fan"],
      names: ["Sweet & Simple Mix", "Little Things Combo", "Cute Shuffle", "Small Sweet Surprise"] }
  ];

  function typeById(id) {
    return TYPES.filter(function (t) { return t.id === id; })[0] || TYPES[0];
  }
  function poolFor(type, products) {
    var all = (products || []).slice();
    if (!type.ids) return all;
    var pool = all.filter(function (p) { return type.ids.indexOf(String(p.id)) !== -1; });
    if (pool.length < 4) {
      var extra = all.filter(function (p) {
        if (pool.indexOf(p) !== -1) return false;
        var hay = (String(p.name || "") + " " + String(p.category || "")).toLowerCase();
        return type.keywords.some(function (k) { return hay.indexOf(k) !== -1; });
      });
      pool = pool.concat(extra);
    }
    if (pool.length < 4) pool = pool.concat(all.filter(function (p) { return pool.indexOf(p) === -1; }));
    return pool;
  }
  function pickDistinct(pool, count, excludeIds, rng) {
    rng = rng || Math.random;
    var avail = pool.filter(function (p) { return (excludeIds || []).indexOf(String(p.id)) === -1; });
    var picked = [];
    while (picked.length < count && avail.length) {
      picked.push(avail.splice(Math.floor(rng() * avail.length), 1)[0]);
    }
    return picked;
  }
  function shuffleCombo(type, products, locked, rng) {
    rng = rng || Math.random;
    var keep = (locked || []).slice(0, 4);
    var target = Math.max(keep.length, 3 + Math.floor(rng() * 2)); // 3-4 items
    var pool = poolFor(type, products);
    var fresh = pickDistinct(pool, target - keep.length,
      keep.map(function (p) { return String(p.id); }), rng);
    var items = keep.concat(fresh);
    if (items.length < 3) { // tiny catalogue safety net
      items = items.concat(pickDistinct(products || [], 3 - items.length,
        items.map(function (p) { return String(p.id); }), rng));
    }
    return items;
  }
  function comboName(type, rng) {
    rng = rng || Math.random;
    return type.names[Math.floor(rng() * type.names.length)];
  }

  var logic = { TYPES: TYPES, typeById: typeById, poolFor: poolFor, shuffleCombo: shuffleCombo, comboName: comboName };
  if (typeof window !== "undefined") window.ShuffleLogic = logic;
  if (typeof module !== "undefined" && module.exports) module.exports = logic;
  if (typeof document === "undefined") return;

  document.addEventListener("DOMContentLoaded", function () {
    var S = window.Surprise;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var chipsEl = document.getElementById("type-chips");
    var slotsEl = document.getElementById("slots");
    var nameEl = document.getElementById("combo-name");
    var typeLabelEl = document.getElementById("combo-type-label");
    var vendorEl = document.getElementById("combo-vendor");
    var orderBtn = document.getElementById("order-btn");
    var priceEl = document.getElementById("combo-price");
    var shuffleBtn = document.getElementById("shuffle-btn");
    var copyBtn = document.getElementById("copy-btn");
    var noteEl = document.getElementById("shuffle-note");
    var confettiEl = document.getElementById("confetti-layer");

    var data = null;
    var currentType = TYPES[0];
    var currentItems = [];
    var lockedIds = {};
    var currentName = "";
    var busy = false;

    chipsEl.innerHTML = TYPES.map(function (t) {
      return '<button type="button" role="tab" class="type-chip' + (t.id === "any" ? " active" : "") +
        '" data-type="' + t.id + '" aria-selected="' + (t.id === "any") + '">' +
        '<span class="chip-icon" aria-hidden="true">' + window.SurpriseIcons.icon(t.icon) + "</span>" + S.esc(t.label) + "</button>";
    }).join("");
    chipsEl.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".type-chip") : null;
      if (!btn || busy) return;
      currentType = typeById(btn.getAttribute("data-type"));
      lockedIds = {};
      Array.prototype.forEach.call(chipsEl.children, function (c) {
        var on = c === btn;
        c.classList.toggle("active", on);
        c.setAttribute("aria-selected", on ? "true" : "false");
      });
      runShuffle();
    });

    function lockedItems() {
      return currentItems.filter(function (p) { return lockedIds[String(p.id)]; });
    }
    function vendorOf(items) {
      return items.length ? S.vendorById(data, items[0].vendorId) : null;
    }
    function comboText() {
      var vendor = vendorOf(currentItems);
      return currentName + " (" + currentType.label + ")" +
        (vendor ? " by " + vendor.name : "") + ": " +
        currentItems.map(function (p) { return p.name; }).join(" + ") +
        " (" + S.itemsPriceLabel(currentItems) + ") — shuffled on Surprise!!";
    }
    function updateOrder() {
      var vendor = vendorOf(currentItems);
      var msg = S.vendorMessage(vendor, "I shuffled a " + currentType.label + " surprise" +
        (vendor ? " from " + vendor.name : "") + " called \"" + currentName + "\": " +
        currentItems.map(function (p) { return p.name; }).join(" + ") +
        "." + S.priceLine(S.itemsPrice(currentItems)) + "\nRecipient city/area: ");
      if (priceEl) priceEl.textContent = S.itemsPriceLabel(currentItems);
      orderBtn.href = S.waLink(S.vendorWaNumber(vendor), msg);
      var stickyOrder = document.getElementById("sticky-order-btn");
      if (stickyOrder) { stickyOrder.href = orderBtn.href; stickyOrder.target = "_blank"; stickyOrder.rel = "noopener"; }
      vendorEl.innerHTML = vendor
        ? 'by <a href="/vendors/' + encodeURIComponent(vendor.slug || vendor.id) + '"><strong>' + S.esc(vendor.name) + "</strong></a> · " + currentItems.length + " items"
        : currentItems.length + " items";
    }
    function slotHtml(p, i, cycling) {
      var locked = !!lockedIds[String(p.id)];
      return '<article class="slot' + (cycling ? " cycling" : " reveal") + (locked ? " locked" : "") +
        '" style="animation-delay:' + (i * 0.12) + 's">' +
        '<div class="slot-photo"><img src="' + S.esc(S.imgSrc(p)) + '" alt="' + S.esc(p.name) + '">' +
        (locked ? '<span class="locked-tag">Locked</span>' : "") + "</div>" +
        '<div class="slot-body"><span class="cat">' + S.esc(p.category || "Gift item") + "</span>" +
        "<h3>" + S.esc(p.name) + "</h3>" +
        '<button type="button" class="lock-btn" data-lock="' + S.esc(String(p.id)) + '" aria-pressed="' + locked + '" aria-label="' + (locked ? "Locked. Tap to unlock this item" : "Lock this item") + '">' +
        (locked ? window.SurpriseIcons.icon("lock") + "Locked" : window.SurpriseIcons.icon("unlock") + "Lock item") + "</button></div></article>";
    }
    function render(items, cycling) {
      slotsEl.innerHTML = items.map(function (p, i) { return slotHtml(p, i, cycling); }).join("");
    }
    slotsEl.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-lock]") : null;
      if (!btn || busy) return;
      var id = btn.getAttribute("data-lock");
      if (lockedIds[id]) delete lockedIds[id]; else lockedIds[id] = true;
      render(currentItems, false);
      noteEl.textContent = lockedItems().length
        ? lockedItems().length + " item(s) locked. Shuffle again and only the rest will change."
        : "Prices are confirmed on WhatsApp before you pay. Tap the lock on any item to keep it while you shuffle the rest.";
    });

    function confettiBurst() {
      if (reduced) return;
      var colours = ["#C4577A", "#C9A24B", "#2B1B2E", "#A83E63", "#F6DDE6"];
      var html = "";
      for (var i = 0; i < 42; i++) {
        html += '<span class="confetti" style="left:' + Math.random() * 100 + "%;background:" +
          colours[i % colours.length] + ";animation-delay:" + (Math.random() * 0.35) +
          "s;transform:rotate(" + Math.random() * 360 + 'deg)"></span>';
      }
      confettiEl.innerHTML = html;
      setTimeout(function () { confettiEl.innerHTML = ""; }, 2200);
    }

    function reveal(items) {
      currentItems = items;
      currentName = comboName(currentType);
      typeLabelEl.innerHTML = window.SurpriseIcons.icon(currentType.icon) + currentType.label;
      nameEl.textContent = currentName;
      render(items, false);
      updateOrder();
      confettiBurst();
    }
    function runShuffle() {
      if (!data || busy) return;
      var keep = lockedItems();
      var finalItems = shuffleCombo(currentType, data.products, keep);
      if (reduced || !finalItems.length) { reveal(finalItems); return; }
      busy = true;
      shuffleBtn.disabled = true;
      shuffleBtn.querySelector(".btn-label").textContent = "Shuffling…";
      nameEl.textContent = "Shuffling your surprise…";
      var pool = poolFor(currentType, data.products);
      var ticks = 0;
      var timer = setInterval(function () {
        ticks++;
        var cycling = finalItems.map(function (p) {
          if (lockedIds[String(p.id)]) return p;
          return pool[Math.floor(Math.random() * pool.length)] || p;
        });
        render(cycling, true);
        if (ticks >= 9) {
          clearInterval(timer);
          busy = false;
          shuffleBtn.disabled = false;
          shuffleBtn.querySelector(".btn-label").innerHTML = window.SurpriseIcons.icon("sparkles") + "Shuffle again";
          reveal(finalItems);
        }
      }, 95);
    }
    shuffleBtn.addEventListener("click", runShuffle);
    copyBtn.addEventListener("click", function () {
      var text = comboText();
      function done() { copyBtn.textContent = "Copied!"; setTimeout(function () { copyBtn.textContent = "Copy combo"; }, 1800); }
      if (navigator.share) {
        navigator.share({ title: "My Surprise!! shuffle", text: text }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {});
      } else {
        var ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });

    S.loadData().then(function (loaded) {
      data = loaded;
      document.getElementById("ready-combos").innerHTML =
        data.combos.map(function (c) { return S.comboCard(data, c); }).join("") ||
        S.emptyState("Ready-made combos are coming soon.");
      reveal(shuffleCombo(currentType, data.products, []));
    });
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

/* Theme: persisted, system-aware, wipe from toggle */
function applyTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem("surprise_theme",t)}catch(e){}
 $$(".theme-btn").forEach(function(b){b.innerHTML=icon(t==="dark"?"sun":"moon");b.setAttribute("aria-label",t==="dark"?"Use light theme":"Use dark theme");b.dataset.tooltip=t==="dark"?"Light theme":"Dark theme"})}
function initTheme(){
 var saved=null;try{saved=localStorage.getItem("surprise_theme")}catch(e){}
 var t=saved||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
 document.documentElement.dataset.theme=t;
 var nav=$(".nav");if(!nav||$(".theme-btn"))return;
 var b=document.createElement("button");b.type="button";b.className="theme-btn";
 var menu=$("#menu-btn");nav.insertBefore(b,menu||null);
 applyTheme(t);
 b.addEventListener("click",function(e){
  var next=document.documentElement.dataset.theme==="dark"?"light":"dark";
  document.documentElement.style.setProperty("--theme-x",e.clientX+"px");
  document.documentElement.style.setProperty("--theme-y",e.clientY+"px");
  if(document.startViewTransition&&!reduced){document.documentElement.classList.add("theme-wiping");
   document.startViewTransition(function(){applyTheme(next)}).finished.finally(function(){document.documentElement.classList.remove("theme-wiping")});
  }else applyTheme(next);
  pulse(b);
 });
}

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
 $$(".card,.step,.dash-row,.inbox-card,.my-card,.stat",root).forEach(function(el,i){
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

function boot(){initTheme();initNav();initMenuIcon();enhance(document);$$(".notice.success,.notice.error,[role='alert']").forEach(function(n){seenNotices.add(n)});
 var pending=false;
 var mo=new MutationObserver(function(){
  if(pending)return;pending=true;
  requestAnimationFrame(function(){pending=false;enhance(document);watchNotices();initTheme();initNav();initMenuIcon()});
 });
 mo.observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.SurpriseUX={toast:toast,pulse:pulse,decode:decode,enhance:enhance};
})();
