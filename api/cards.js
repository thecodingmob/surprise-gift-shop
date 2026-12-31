// Surprise!! shared occasion cards, including WhatsApp group cards.
// POST creates a card + unguessable short link. A free sender account
// is required; sender email comes from the verified account (usage
// tracking only, never shown to the recipient).
// GET ?slug= returns the card for the recipient page (no sender email)
// and counts the view. GET ?action=stats is admin-only usage tracking.
// Storage: public.shared_cards (see supabase-shared-cards.sql). Until
// that SQL is run, endpoints return code "cards_setup_pending".
const crypto = require("crypto");
let waitUntil = null;
try { waitUntil = require("@vercel/functions").waitUntil; } catch (e) { /* local fallback: await */ }
const { configured, send, readBody, rateLimited, supa, currentUser, cleanText } = require("./_lib");

const GROUPS = ["friends","bestie","lovers","tech-bro","family","parents","siblings","uncles","aunties","relatives","grandparents","cousins","mentor-boss","pastor","colleagues","neighbours","tech-group","school-class-group","family-group","church-group","office-team","study-group","alumni-group","community-group","sports-group","business-group","others"];
const LEGACY_GROUPS = ["friends", "lovers", "tech-bro", "family", "others"];
const TONES = ["warm", "funny", "proud", "grateful", "romantic"];
const PALETTES = ["green", "plum", "rose", "cream", "olive", "wine", "boxing-teal", "boxing-coral"];
// Creation occasions only. Retired seasonal cards (christmas,
// boxing-day) already stored still read back unchanged via GET.
const OCCASIONS = ["new-year","birthday","anniversary","congratulations","thank-you","just-because"];
// Motifs and reactions are stored as icon IDs. Legacy emoji values
// from older cards are mapped to IDs on read and on write (unicode
// escapes, so no literal emoji remains in source).
const MOTIFS = ["tree","snow","gift","sparkles","star","candle","ribbon","heart","fireworks","cake","hearts","trophy","pray","mail","flower","balloon","party","cheers","rose","ring","cupcake","sun","bouquet"];
const LEGACY_MOTIFS = {
  "\u{1F384}": "tree", "\u2744\uFE0F": "snow", "\u2744": "snow",
  "\u{1F381}": "gift", "\u2728": "sparkles", "\u2B50": "star",
  "\u{1F56F}\uFE0F": "candle", "\u{1F56F}": "candle",
  "\u{1F380}": "ribbon", "\u{1F9E1}": "heart", "\u{1F90D}": "heart",
  "\u{1F386}": "fireworks", "\u{1F387}": "fireworks",
  "\u{1F382}": "cake", "\u{1F49E}": "hearts",
  "\u2764\uFE0F": "heart", "\u2764": "heart",
  "\u{1F3C6}": "trophy", "\u{1F64F}": "pray",
  "\u{1F48C}": "mail", "\u{1F338}": "flower",
  "\u{1F388}": "balloon", "\u{1F389}": "party",
  "\u{1F942}": "cheers", "\u{1F339}": "rose",
  "\u{1F48D}": "ring", "\u{1F9C1}": "cupcake",
  "\u2600\uFE0F": "sun", "\u2600": "sun", "\u{1F490}": "bouquet"
};
const REACTIONS = ["love", "touched", "laugh", "pray"];
const LEGACY_REACTIONS = {
  "\u2764\uFE0F": "love", "\u2764": "love",
  "\u{1F979}": "touched", "\u{1F602}": "laugh", "\u{1F64F}": "pray"
};
function normalizeMotif(m) {
  const v = String(m == null ? "" : m).trim();
  if (MOTIFS.indexOf(v) !== -1) return v;
  return LEGACY_MOTIFS[v] || "gift";
}
function normalizeReaction(r) {
  const v = String(r == null ? "" : r).trim();
  if (REACTIONS.indexOf(v) !== -1) return v;
  return LEGACY_REACTIONS[v] || "";
}
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SLUG_RE = /^[A-Za-z0-9]{8,12}$/;

function wordCount(text) {
  return String(text || "").trim().split(/\s+/).filter(Boolean).length;
}

function makeSlug() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.randomBytes(10);
  let slug = "";
  for (let i = 0; i < 10; i++) slug += chars[bytes[i] % chars.length];
  return slug;
}

function validateCreate(body, user) {
  body = body || {};
  const occasion = cleanText(body.occasion || "new-year", 30).toLowerCase();
  if (OCCASIONS.indexOf(occasion) === -1) return { error: "Pick an occasion for your free card." };
  const group = cleanText(body.group, 30).toLowerCase();
  if (GROUPS.indexOf(group) === -1) return { error: "Pick who the card is for from the list, for example Friends, Family, Uncles, Tech Group or School Class Group." };
  const headline = cleanText(body.headline, 80);
  if (headline.length < 3) return { error: "Give your card a headline." };
  const message = cleanText(body.message, 900);
  const words = wordCount(message);
  if (words < 30) return { error: "Your message needs at least 30 heartfelt words. It has " + words + " so far." };
  if (words > 120) return { error: "Your message is a little long. Keep it under 120 words so it reads beautifully on the card." };
  const recipientName = cleanText(body.recipientName, 60);
  if (!recipientName) return { error: group.endsWith("-group") || group === "office-team" ? "Add your WhatsApp group name, for example SS3 Class of 2026." : "Add the name of the person receiving the card." };
  const senderName = cleanText(body.senderName, 60) || cleanText(user && user.name, 60) ||
    String((user && user.email) || "").split("@")[0].slice(0, 60);
  if (!senderName) return { error: "Add your name so they know who sent the card." };
  // Email is taken from the verified account, never from the client.
  const senderEmail = String((user && user.email) || "").toLowerCase();
  if (!EMAIL_RE.test(senderEmail)) return { error: "Please log in with your free account to send this card.", code: "signup_required" };
  const toneRaw = cleanText(body.tone || "warm", 20).toLowerCase();
  const tone = TONES.indexOf(toneRaw) !== -1 ? toneRaw : "warm";
  const memoryLine = cleanText(body.memoryLine, 180);
  const palette = PALETTES.indexOf(cleanText(body.palette, 20).toLowerCase()) !== -1
    ? cleanText(body.palette, 20).toLowerCase() : "green";
  const motif = normalizeMotif(body.motif);
  return {
    value: {
      occasion, group_name: group, headline, message,
      recipient_name: recipientName, sender_name: senderName,
      sender_email: senderEmail, palette, motif, tone, memory_line: memoryLine,
      is_custom: body.isCustom === true
    }
  };
}

function isTableMissing(err) {
  const msg = String((err && err.message) || "").toLowerCase();
  return msg.indexOf("shared_cards") !== -1 &&
    (msg.indexOf("does not exist") !== -1 || msg.indexOf("schema cache") !== -1 ||
     msg.indexOf("could not find") !== -1 || msg.indexOf("relation") !== -1);
}

function isColumnMissing(err) {
  const msg = String((err && err.message) || "").toLowerCase();
  return ["memory_line","tone","opened_at","reaction","reaction_reply","reaction_name","reacted_at"].some((c)=>msg.indexOf(c)!==-1) &&
    (msg.indexOf("does not exist") !== -1 || msg.indexOf("schema cache") !== -1 ||
     msg.indexOf("could not find") !== -1 || msg.indexOf("column") !== -1);
}
const MEMORY_MARKER = "\n\n[[surprise-memory:";
function encodeMemoryFallback(value) {
  const copy = Object.assign({}, value);
  const memory = copy.memory_line; delete copy.memory_line; delete copy.tone;
  if (memory) copy.message = copy.message + MEMORY_MARKER + encodeURIComponent(memory) + "]]";
  return copy;
}
function decodeMemory(row) {
  let message = stripMarker(messageWithoutReaction(row), GROUP_MARKER).message;
  let memoryLine = String((row && row.memory_line) || "");
  const at = message.indexOf(MEMORY_MARKER);
  if (at !== -1) {
    const end = message.indexOf("]]", at);
    if (end !== -1) {
      try { memoryLine = decodeURIComponent(message.slice(at + MEMORY_MARKER.length, end)); } catch (e) {}
      message = message.slice(0, at);
    }
  }
  return { message, memoryLine };
}

const GROUP_MARKER = "\n\n[[surprise-group:";
function isGroupConstraint(err) {
  const msg = String((err && err.message) || "").toLowerCase();
  return msg.indexOf("group_name") !== -1 &&
    (msg.indexOf("check") !== -1 || msg.indexOf("constraint") !== -1 || msg.indexOf("violates") !== -1);
}
// Before supabase-card-groups.sql is run, the old check constraint
// only allows the original 5 groups. Store new groups as "others"
// with the real group encoded in the message (stripped on read).
function encodeGroupFallback(value) {
  const copy = Object.assign({}, value);
  if (LEGACY_GROUPS.indexOf(copy.group_name) === -1) {
    copy.message = copy.message + GROUP_MARKER + encodeURIComponent(copy.group_name) + "]]";
    copy.group_name = "others";
  }
  return copy;
}
function decodeGroup(row) {
  const raw = String((row && row.message) || "");
  const at = raw.indexOf(GROUP_MARKER);
  if (at !== -1) {
    const end = raw.indexOf("]]", at);
    if (end !== -1) {
      try {
        const g = decodeURIComponent(raw.slice(at + GROUP_MARKER.length, end));
        if (GROUPS.indexOf(g) !== -1) return g;
      } catch (e) {}
    }
  }
  return (row && row.group_name) || "others";
}
const REACTION_MARKER = "\n\n[[surprise-reaction:";
function stripMarker(message, marker) {
  const at = message.indexOf(marker);
  if (at === -1) return { message, value: "" };
  const end = message.indexOf("]]", at);
  if (end === -1) return { message, value: "" };
  return { message: message.slice(0, at) + message.slice(end + 2), value: message.slice(at + marker.length, end) };
}
function decodeTracking(row) {
  const raw = String((row && row.message) || "");
  const stripped = stripMarker(raw, REACTION_MARKER);
  let stored = {};
  if (stripped.value) {
    try { stored = JSON.parse(decodeURIComponent(stripped.value)) || {}; } catch (e) { stored = {}; }
  }
  const views = Number(row && row.view_count) || 0;
  let replies = Array.isArray(stored.replies) ? stored.replies.filter((r) => r && r.reaction).map((r, i) => ({
    id: String(r.id || ((row && row.slug || "card") + "-" + (r.reactedAt || i))),
    reaction: normalizeReaction(r.reaction), reply: String(r.reply || ""),
    name: String(r.name || ""), reactedAt: r.reactedAt || null
  })) : [];
  const legacyReaction = normalizeReaction((row && row.reaction) || stored.reaction || "");
  const legacyAt = (row && row.reacted_at) || stored.reactedAt || null;
  if (legacyReaction && !replies.some((r) => r.reactedAt === legacyAt && r.reaction === legacyReaction &&
      r.reply === String((row && row.reaction_reply) || stored.reply || "") &&
      r.name === String((row && row.reaction_name) || stored.name || ""))) {
    replies.push({
      id: String((row && row.slug || "card") + "-legacy-" + (legacyAt || "1")),
      reaction: legacyReaction,
      reply: String((row && row.reaction_reply) || stored.reply || ""),
      name: String((row && row.reaction_name) || stored.name || ""),
      reactedAt: legacyAt
    });
  }
  replies.sort((a,b) => String(a.reactedAt || "").localeCompare(String(b.reactedAt || "")));
  const latest = replies[replies.length - 1] || {};
  return {
    openedAt: (row && row.opened_at) || stored.openedAt || (views > 0 ? (row && row.last_viewed_at) || null : null),
    reaction: latest.reaction || "",
    reactionReply: latest.reply || "",
    reactionName: latest.name || "",
    reactedAt: latest.reactedAt || null,
    replies,
    replyCount: replies.length,
    views,
    lastViewedAt: (row && row.last_viewed_at) || null
  };
}
function messageWithoutReaction(row) {
  return stripMarker(String((row && row.message) || ""), REACTION_MARKER).message;
}
function encodeReactionFallback(row, tracking) {
  return messageWithoutReaction(row) + REACTION_MARKER + encodeURIComponent(JSON.stringify(tracking)) + "]]";
}
function validateReaction(body) {
  body = body || {};
  const slug = cleanText(body.slug, 20);
  if (!SLUG_RE.test(slug)) return { error: "This card link does not look right.", code: "card_not_found", status: 404 };
  const reaction = normalizeReaction(cleanText(body.reaction, 10));
  if (!reaction) return { error: "Pick a reaction first.", status: 400 };
  if (String(body.reply || "").length > 140) return { error: "Keep your reply under 140 characters.", status: 400 };
  return { value: { slug, reaction, reply: cleanText(body.reply, 140), name: cleanText(body.name, 60) } };
}
function viewerKind(viewer, row) {
  if (!viewer) return "recipient";
  if (viewer.role === "admin") return "admin";
  if (String(viewer.email || "").toLowerCase() === String((row && row.sender_email) || "").toLowerCase()) return "sender";
  return "recipient";
}
const CARD_SELECT_FULL = "slug,occasion,group_name,headline,message,memory_line,tone,palette,motif,recipient_name,sender_name,sender_email,is_custom,view_count,created_at,last_viewed_at,opened_at,reaction,reaction_reply,reaction_name,reacted_at";
const CARD_SELECT_MID = "slug,occasion,group_name,headline,message,memory_line,tone,palette,motif,recipient_name,sender_name,sender_email,is_custom,view_count,created_at,last_viewed_at";
const CARD_SELECT_BASE = "slug,occasion,group_name,headline,message,palette,motif,recipient_name,sender_name,sender_email,is_custom,view_count,created_at,last_viewed_at";
async function selectCards(base, suffix) {
  const selects = [CARD_SELECT_FULL, CARD_SELECT_MID, CARD_SELECT_BASE];
  let lastErr = null;
  for (const select of selects) {
    try { return await supa(base + "&select=" + select + (suffix || "")); }
    catch (err) { if (!isColumnMissing(err)) throw err; lastErr = err; }
  }
  throw lastErr;
}
function setupPending(res) {
  return send(res, 503, {
    error: "Card links are being set up. Please try again soon.",
    code: "cards_setup_pending"
  });
}

function mapPublicCard(row) {
  // Deliberately no sender_email / sender id: recipient never sees it.
  const decoded = decodeMemory(row);
  return {
    slug: row.slug,
    occasion: row.occasion,
    group: decodeGroup(row),
    headline: row.headline,
    message: decoded.message,
    memoryLine: decoded.memoryLine,
    tone: row.tone || "warm",
    palette: row.palette || "green",
    motif: normalizeMotif(row.motif),
    recipientName: row.recipient_name || "",
    senderName: row.sender_name || "",
    isCustom: row.is_custom === true,
    createdAt: row.created_at || null
  };
}

async function createCard(req, res) {
  const user = await currentUser(req, { light: true });
  if (!user) {
    return send(res, 401, {
      error: "Create your free account to send this card and track when it is opened.",
      code: "signup_required"
    });
  }
  const ip = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
  // Per-account limit is generous for real sharing; the shared-IP cap
  // is far higher so schools/offices on one NAT address are not blocked.
  if (rateLimited("cards:user:" + user.id, 60, 60 * 60 * 1000) ||
      rateLimited("cards:ip:" + ip, 600, 60 * 60 * 1000)) {
    return send(res, 429, { error: "Too many cards created. Please wait a little and try again." });
  }
  const checked = validateCreate(readBody(req), user);
  if (checked.error) return send(res, checked.code === "signup_required" ? 401 : 400, { error: checked.error, code: checked.code });
  for (let attempt = 0; attempt < 5; attempt++) {
    const slug = makeSlug();
    try {
      let rows;
      try {
        rows = await supa("/rest/v1/shared_cards", {
          method: "POST",
          body: Object.assign({ slug }, checked.value)
        });
      } catch (err) {
        if (isGroupConstraint(err)) {
          // Live before supabase-card-groups.sql: real group encoded
          // in the message, stored as "others", decoded on read.
          try {
            rows = await supa("/rest/v1/shared_cards", {
              method: "POST",
              body: Object.assign({ slug }, encodeGroupFallback(checked.value))
            });
          } catch (err2) {
            if (!isColumnMissing(err2)) throw err2;
            rows = await supa("/rest/v1/shared_cards", {
              method: "POST",
              body: Object.assign({ slug }, encodeMemoryFallback(encodeGroupFallback(checked.value)))
            });
          }
        } else if (isColumnMissing(err)) {
          // Live before the optional tone/memory_line SQL: store the
          // memory line encoded in the message and strip it on read.
          try {
            rows = await supa("/rest/v1/shared_cards", {
              method: "POST",
              body: Object.assign({ slug }, encodeMemoryFallback(checked.value))
            });
          } catch (err2) {
            if (!isGroupConstraint(err2)) throw err2;
            rows = await supa("/rest/v1/shared_cards", {
              method: "POST",
              body: Object.assign({ slug }, encodeMemoryFallback(encodeGroupFallback(checked.value)))
            });
          }
        } else throw err;
      }
      const row = Array.isArray(rows) && rows[0] ? rows[0] : { slug };
      return send(res, 201, {
        slug: row.slug || slug,
        url: "https://usesurprise.cv/c/" + (row.slug || slug)
      });
    } catch (err) {
      if (isTableMissing(err)) return setupPending(res);
      const msg = String(err.message || "").toLowerCase();
      if (msg.indexOf("duplicate") !== -1 || msg.indexOf("unique") !== -1 || err.status === 409) continue;
      return send(res, 502, { error: "Could not create your card link. Please try again." });
    }
  }
  return send(res, 502, { error: "Could not create your card link. Please try again." });
}

async function countView(slug, knownCount, openedAt) {
  // Compare-and-swap increment: only updates if the count is still the
  // value we read, retrying on a concurrent view, so viral traffic on
  // one card does not lose counts to last-write-wins races.
  let current = Number(knownCount) || 0;
  for (let attempt = 0; attempt < 3; attempt++) {
    let rows;
    try {
      rows = await supa(
        "/rest/v1/shared_cards?slug=eq." + encodeURIComponent(slug) +
        "&view_count=eq." + current,
        { method: "PATCH", body: Object.assign({ view_count: current + 1, last_viewed_at: new Date().toISOString() }, openedAt ? {} : { opened_at: new Date().toISOString() }) }
      );
    } catch (err) {
      if (!isColumnMissing(err)) throw err;
      rows = await supa(
        "/rest/v1/shared_cards?slug=eq." + encodeURIComponent(slug) +
        "&view_count=eq." + current,
        { method: "PATCH", body: { view_count: current + 1, last_viewed_at: new Date().toISOString() } }
      );
    }
    if (Array.isArray(rows) && rows.length) return;
    const fresh = await supa("/rest/v1/shared_cards?slug=eq." + encodeURIComponent(slug) + "&select=view_count");
    if (!Array.isArray(fresh) || !fresh[0]) return;
    current = Number(fresh[0].view_count) || 0;
  }
}

async function fetchCardRow(slug) {
  const rows = await selectCards("/rest/v1/shared_cards?slug=eq." + encodeURIComponent(slug), "&limit=1");
  return Array.isArray(rows) && rows[0] ? rows[0] : null;
}
async function viewerFrom(req) {
  if (!req.headers.authorization) return null;
  try { return await currentUser(req, { light: true }); } catch (e) { return null; }
}
async function getCard(req, res, slug, shouldCount) {
  if (!SLUG_RE.test(slug || "")) {
    return send(res, 404, { error: "This card link does not look right.", code: "card_not_found" });
  }
  let row;
  try { row = await fetchCardRow(slug); }
  catch (err) {
    if (isTableMissing(err)) return setupPending(res);
    return send(res, 502, { error: "Could not load this card. Please try again." });
  }
  if (!row) return send(res, 404, { error: "This card is no longer available. It may have been deleted by the sender.", code: "card_not_found" });
  const viewer = await viewerFrom(req);
  const kind = viewerKind(viewer, row);
  const preview = kind === "admin" || kind === "sender";
  if (shouldCount && !preview) {
    const tracking = decodeTracking(row);
    const task = countView(slug, row.view_count, tracking.openedAt).catch(function () {});
    if (waitUntil) {
      try { waitUntil(task); } catch (e) { await task; }
    } else await task;
  }
  return send(res, 200, {
    card: mapPublicCard(row),
    viewerIsAdmin: kind === "admin",
    viewerIsSender: kind === "sender",
    preview
  });
}

async function reactCard(req, res) {
  const checked = validateReaction(readBody(req));
  if (checked.error) return send(res, checked.status || 400, { error: checked.error, code: checked.code });
  const ip = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
  if (rateLimited("cards:react:" + ip + ":" + checked.value.slug, 20, 60 * 60 * 1000) ||
      rateLimited("cards:react-ip:" + ip, 200, 60 * 60 * 1000)) {
    return send(res, 429, { error: "Too many reactions. Please wait a little and try again." });
  }
  let row;
  try { row = await fetchCardRow(checked.value.slug); }
  catch (err) {
    if (isTableMissing(err)) return setupPending(res);
    return send(res, 502, { error: "Could not send your reaction. Please try again." });
  }
  if (!row) return send(res, 404, { error: "We could not find this card.", code: "card_not_found" });
  const viewer = await viewerFrom(req);
  const kind = viewerKind(viewer, row);
  if (kind === "admin" || kind === "sender") {
    return send(res, 403, { error: "Preview opens cannot send reactions.", code: "preview_no_reaction", viewerIsAdmin: kind === "admin", viewerIsSender: kind === "sender" });
  }
  const now = new Date().toISOString();
  const before = decodeTracking(row);
  const newReply = {
    id: checked.value.slug + "-" + Date.now().toString(36) + "-" + crypto.randomBytes(3).toString("hex"),
    reaction: checked.value.reaction,
    reply: checked.value.reply,
    name: checked.value.name,
    reactedAt: now
  };
  const tracking = {
    openedAt: before.openedAt || now,
    reaction: newReply.reaction,
    reply: newReply.reply,
    name: newReply.name,
    reactedAt: now,
    // Every recipient/group member reply is kept, not overwritten.
    replies: (before.replies || []).concat([newReply]).slice(-500)
  };
  try {
    try {
      await supa("/rest/v1/shared_cards?slug=eq." + encodeURIComponent(checked.value.slug), {
        method: "PATCH",
        body: {
          opened_at: tracking.openedAt, reaction: tracking.reaction,
          reaction_reply: tracking.reply, reaction_name: tracking.name,
          reacted_at: tracking.reactedAt, last_viewed_at: now,
          message: encodeReactionFallback(row, tracking)
        }
      });
    } catch (err) {
      if (!isColumnMissing(err)) throw err;
      // Works before the reactions SQL: store encoded in the message
      // (stripped on every read, like the memory-line fallback).
      await supa("/rest/v1/shared_cards?slug=eq." + encodeURIComponent(checked.value.slug), {
        method: "PATCH",
        body: { message: encodeReactionFallback(row, tracking), last_viewed_at: now }
      });
    }
  } catch (err) {
    if (isTableMissing(err)) return setupPending(res);
    return send(res, 502, { error: "Could not send your reaction. Please try again." });
  }
  return send(res, 200, { ok: true, reaction: tracking.reaction, reactedAt: tracking.reactedAt, reply: newReply, replyCount: tracking.replies.length });
}

function canDeleteCard(user, row) {
  if (!user || !row) return false;
  if (user.role === "admin") return true;
  return String(user.email || "").toLowerCase() ===
    String(row.sender_email || "").toLowerCase();
}

async function deleteCard(req, res, slugFromQuery) {
  const user = await currentUser(req);
  if (!user) {
    return send(res, 401, { error: "Log in to delete this card.", code: "signup_required" });
  }
  const body = readBody(req);
  const slug = cleanText(slugFromQuery || body.slug || body.id, 20);
  if (!SLUG_RE.test(slug)) {
    return send(res, 404, { error: "This card is no longer available.", code: "card_not_found" });
  }
  const ip = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
  if (rateLimited("cards:delete:user:" + user.id, 60, 60 * 60 * 1000) ||
      rateLimited("cards:delete:ip:" + ip, 300, 60 * 60 * 1000)) {
    return send(res, 429, { error: "Too many deletions. Please wait a little and try again." });
  }
  let row;
  try { row = await fetchCardRow(slug); }
  catch (err) {
    if (isTableMissing(err)) return setupPending(res);
    return send(res, 502, { error: "Could not delete this card. Please try again." });
  }
  if (!row) {
    return send(res, 404, { error: "This card is no longer available.", code: "card_not_found" });
  }
  if (!canDeleteCard(user, row)) {
    return send(res, 403, { error: "Only the sender or an admin can delete this card.", code: "delete_forbidden" });
  }
  try {
    const rows = await supa("/rest/v1/shared_cards?slug=eq." + encodeURIComponent(slug), {
      method: "DELETE"
    });
    if (Array.isArray(rows) && rows.length === 0) {
      return send(res, 404, { error: "This card is no longer available.", code: "card_not_found" });
    }
  } catch (err) {
    if (isTableMissing(err)) return setupPending(res);
    return send(res, 502, { error: "Could not delete this card. Please try again." });
  }
  // Audit-safe response: who acted by role only, never an email.
  return send(res, 200, {
    ok: true, deleted: true, slug,
    deletedBy: user.role === "admin" ? "admin" : "sender"
  });
}

async function myCards(req, res) {
  const user = await currentUser(req, { light: true });
  if (!user) return send(res, 401, { error: "Log in to see your cards.", code: "signup_required" });
  const email = String(user.email || "").toLowerCase();
  let rows;
  try {
    rows = await selectCards("/rest/v1/shared_cards?sender_email=eq." + encodeURIComponent(email), "&order=created_at.desc&limit=100");
  } catch (err) {
    if (isTableMissing(err)) return setupPending(res);
    return send(res, 502, { error: "Could not load your cards." });
  }
  rows = Array.isArray(rows) ? rows : [];
  return send(res, 200, { cards: rows.map((r) => Object.assign(mapPublicCard(r), {
    url: "https://usesurprise.cv/c/" + r.slug
  }, decodeTracking(r))) });
}

function isSavedTableMissing(err) {
  const msg = String((err && err.message) || "").toLowerCase();
  return msg.indexOf("saved_cards") !== -1 &&
    (msg.indexOf("does not exist") !== -1 || msg.indexOf("schema cache") !== -1 ||
     msg.indexOf("could not find") !== -1 || msg.indexOf("relation") !== -1);
}
// Cards a recipient kept, synced to their account so they appear on
// every device they log in on. Local "saved on this phone" remains
// the fallback until supabase-saved-cards.sql is run.
async function savedCards(req, res, url) {
  const user = await currentUser(req, { light: true });
  if (!user) return send(res, 401, { error: "Log in to sync saved cards.", code: "signup_required" });
  const email = String(user.email || "").toLowerCase();
  try {
    if (req.method === "GET") {
      const rows = await supa("/rest/v1/saved_cards?user_email=eq." + encodeURIComponent(email) +
        "&select=slug,created_at&order=created_at.desc&limit=100");
      const slugs = (rows || []).map((r) => r.slug);
      let cards = [];
      if (slugs.length) {
        const found = await selectCards("/rest/v1/shared_cards?slug=in.(" + slugs.map(encodeURIComponent).join(",") + ")", "");
        const bySlug = {};
        (found || []).forEach((r) => { bySlug[r.slug] = r; });
        cards = slugs.filter((s) => bySlug[s]).map((s) => Object.assign(mapPublicCard(bySlug[s]), {
          url: "https://usesurprise.cv/c/" + s, synced: true
        }));
      }
      return send(res, 200, { cards, synced: true });
    }
    const body = readBody(req);
    const slug = cleanText(body.slug || url.searchParams.get("slug"), 20);
    if (!/^[A-Za-z0-9]{8,12}$/.test(slug)) return send(res, 400, { error: "Invalid card." });
    if (req.method === "POST") {
      await supa("/rest/v1/saved_cards", {
        method: "POST",
        headers: { Prefer: "resolution=ignore-duplicates,return=representation" },
        body: { user_email: email, slug }
      });
      return send(res, 200, { ok: true, synced: true });
    }
    if (req.method === "DELETE") {
      await supa("/rest/v1/saved_cards?user_email=eq." + encodeURIComponent(email) +
        "&slug=eq." + encodeURIComponent(slug), { method: "DELETE" });
      return send(res, 200, { ok: true, synced: true });
    }
    return send(res, 405, { error: "Method not allowed." });
  } catch (err) {
    if (isSavedTableMissing(err)) {
      return send(res, 503, { error: "Account saved cards are opening soon.", code: "saved_cards_setup_pending" });
    }
    return send(res, 502, { error: "Could not sync saved cards." });
  }
}

async function stats(req, res) {
  const user = await currentUser(req);
  if (!user || user.role !== "admin") return send(res, 403, { error: "Admin only." });
  let rows;
  try {
    rows = await selectCards("/rest/v1/shared_cards?slug=not.is.null", "&order=created_at.desc&limit=1000");
  } catch (err) {
    if (isTableMissing(err)) return setupPending(res);
    return send(res, 502, { error: "Could not load card usage." });
  }
  rows = Array.isArray(rows) ? rows : [];
  const emails = {};
  let totalViews = 0;
  rows.forEach((r) => {
    totalViews += Number(r.view_count) || 0;
    if (r.sender_email) emails[String(r.sender_email).toLowerCase()] = true;
  });
  return send(res, 200, {
    totalCards: rows.length,
    totalViews,
    uniqueSenders: Object.keys(emails).length,
    recent: rows.slice(0, 50).map((r) => Object.assign({
      slug: r.slug, occasion: r.occasion || "new-year", group: decodeGroup(r), headline: r.headline || "", senderName: r.sender_name || "",
      senderEmail: r.sender_email || "", recipientName: r.recipient_name || "",
      isCustom: r.is_custom === true, createdAt: r.created_at || null
    }, decodeTracking(r)))
  });
}

async function handler(req, res) {
  if (!configured()) return setupPending(res);
  try {
    const url = new URL(req.url || "/", "https://usesurprise.cv");
    if (url.searchParams.get("action") === "saved") return await savedCards(req, res, url);
    if (req.method === "DELETE") {
      return await deleteCard(req, res, url.searchParams.get("slug") || url.searchParams.get("id") || "");
    }
    if (req.method === "POST") {
      if (url.searchParams.get("action") === "react") return await reactCard(req, res);
      return await createCard(req, res);
    }
    if (req.method === "GET") {
      if (url.searchParams.get("action") === "stats") return await stats(req, res);
      if (url.searchParams.get("action") === "mine") return await myCards(req, res);
      return await getCard(req, res, url.searchParams.get("slug") || "", url.searchParams.get("count") !== "0");
    }
    return send(res, 405, { error: "Method not allowed." });
  } catch (err) {
    if (isTableMissing(err)) return setupPending(res);
    return send(res, 502, { error: "Something went wrong. Please try again." });
  }
}

module.exports = handler;
module.exports._test = { OCCASIONS, validateCreate, validateReaction, viewerKind, canDeleteCard, decodeTracking, encodeReactionFallback, makeSlug, mapPublicCard, isTableMissing, isColumnMissing, encodeMemoryFallback, decodeMemory, encodeGroupFallback, decodeGroup, isGroupConstraint, wordCount, GROUPS, TONES, PALETTES, MOTIFS, REACTIONS };
