// Surprise!! shared Christmas cards.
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

const GROUPS = ["friends", "lovers", "tech-bro", "family", "others"];
const TONES = ["warm", "funny", "proud", "grateful", "romantic"];
const PALETTES = ["green", "plum", "rose", "cream", "olive", "wine"];
const MOTIFS = ["🎄", "❄️", "🎁", "✨", "⭐", "🕯️"];
// SQL default is the ASCII alias "tree" (no emoji in SQL); map it to the
// tree motif the UI renders, and accept it from clients too.
const MOTIF_ALIASES = { tree: "🎄" };
function normalizeMotif(m) {
  if (MOTIF_ALIASES[m]) return MOTIF_ALIASES[m];
  return MOTIFS.indexOf(m) !== -1 ? m : "🎄";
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
  const occasion = cleanText(body.occasion || "christmas", 30).toLowerCase();
  if (occasion !== "christmas") return { error: "Only Christmas cards can be sent right now." };
  const group = cleanText(body.group, 30).toLowerCase();
  if (GROUPS.indexOf(group) === -1) return { error: "Pick who the card is for: Friends, Lovers, Tech Bro, Family or Others." };
  const headline = cleanText(body.headline, 80);
  if (headline.length < 3) return { error: "Give your card a headline." };
  const message = cleanText(body.message, 900);
  const words = wordCount(message);
  if (words < 30) return { error: "Your message needs at least 30 heartfelt words. It has " + words + " so far." };
  if (words > 120) return { error: "Your message is a little long. Keep it under 120 words so it reads beautifully on the card." };
  const recipientName = cleanText(body.recipientName, 60);
  if (!recipientName) return { error: "Add the name of the person receiving the card." };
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
  return (msg.indexOf("memory_line") !== -1 || msg.indexOf("tone") !== -1) &&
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
  let message = String((row && row.message) || "");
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
    group: row.group_name,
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
        // Live before the optional tone/memory_line SQL: store the
        // memory line encoded in the message and strip it on read.
        if (!isColumnMissing(err)) throw err;
        rows = await supa("/rest/v1/shared_cards", {
          method: "POST",
          body: Object.assign({ slug }, encodeMemoryFallback(checked.value))
        });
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

async function countView(slug, knownCount) {
  // Compare-and-swap increment: only updates if the count is still the
  // value we read, retrying on a concurrent view, so viral traffic on
  // one card does not lose counts to last-write-wins races.
  let current = Number(knownCount) || 0;
  for (let attempt = 0; attempt < 3; attempt++) {
    const rows = await supa(
      "/rest/v1/shared_cards?slug=eq." + encodeURIComponent(slug) +
      "&view_count=eq." + current,
      { method: "PATCH", body: { view_count: current + 1, last_viewed_at: new Date().toISOString() } }
    );
    if (Array.isArray(rows) && rows.length) return;
    const fresh = await supa("/rest/v1/shared_cards?slug=eq." + encodeURIComponent(slug) + "&select=view_count");
    if (!Array.isArray(fresh) || !fresh[0]) return;
    current = Number(fresh[0].view_count) || 0;
  }
}

async function getCard(req, res, slug, shouldCount) {
  if (!SLUG_RE.test(slug || "")) {
    return send(res, 404, { error: "This card link does not look right.", code: "card_not_found" });
  }
  let rows;
  try {
    try {
      rows = await supa("/rest/v1/shared_cards?slug=eq." + encodeURIComponent(slug) +
        "&select=slug,occasion,group_name,headline,message,memory_line,tone,palette,motif,recipient_name,sender_name,is_custom,view_count,created_at");
    } catch (err) {
      if (!isColumnMissing(err)) throw err;
      rows = await supa("/rest/v1/shared_cards?slug=eq." + encodeURIComponent(slug) +
        "&select=slug,occasion,group_name,headline,message,palette,motif,recipient_name,sender_name,is_custom,view_count,created_at");
    }
  } catch (err) {
    if (isTableMissing(err)) return setupPending(res);
    return send(res, 502, { error: "Could not load this card. Please try again." });
  }
  const row = Array.isArray(rows) && rows[0] ? rows[0] : null;
  if (!row) return send(res, 404, { error: "We could not find this card. The link may be incomplete.", code: "card_not_found" });
  if (shouldCount) {
    // Best-effort tracking after the response via waitUntil, so the
    // recipient never waits on a database write to see their card.
    const task = countView(slug, row.view_count).catch(function () {});
    if (waitUntil) {
      try { waitUntil(task); } catch (e) { await task; }
    } else {
      await task;
    }
  }
  return send(res, 200, { card: mapPublicCard(row) });
}


async function myCards(req, res) {
  const user = await currentUser(req, { light: true });
  if (!user) return send(res, 401, { error: "Log in to see your cards.", code: "signup_required" });
  const email = String(user.email || "").toLowerCase();
  let rows;
  const base = "/rest/v1/shared_cards?sender_email=eq." + encodeURIComponent(email);
  try {
    rows = await supa(base + "&select=slug,occasion,group_name,headline,message,memory_line,tone,palette,motif,recipient_name,sender_name,is_custom,view_count,created_at,last_viewed_at&order=created_at.desc&limit=100");
  } catch (err) {
    if (!isColumnMissing(err)) {
      if (isTableMissing(err)) return setupPending(res);
      return send(res, 502, { error: "Could not load your cards." });
    }
    rows = await supa(base + "&select=slug,occasion,group_name,headline,message,palette,motif,recipient_name,sender_name,is_custom,view_count,created_at,last_viewed_at&order=created_at.desc&limit=100");
  }
  rows = Array.isArray(rows) ? rows : [];
  return send(res, 200, { cards: rows.map((r) => Object.assign(mapPublicCard(r), {
    url: "https://usesurprise.cv/c/" + r.slug,
    views: Number(r.view_count) || 0,
    lastViewedAt: r.last_viewed_at || null
  })) });
}

async function stats(req, res) {
  const user = await currentUser(req);
  if (!user || user.role !== "admin") return send(res, 403, { error: "Admin only." });
  let rows;
  try {
    rows = await supa("/rest/v1/shared_cards?select=slug,group_name,sender_name,sender_email,is_custom,view_count,created_at,last_viewed_at&order=created_at.desc&limit=1000");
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
    recent: rows.slice(0, 50).map((r) => ({
      slug: r.slug, group: r.group_name, senderName: r.sender_name || "",
      senderEmail: r.sender_email || "", isCustom: r.is_custom === true,
      views: Number(r.view_count) || 0, createdAt: r.created_at || null,
      lastViewedAt: r.last_viewed_at || null
    }))
  });
}

async function handler(req, res) {
  if (!configured()) return setupPending(res);
  try {
    if (req.method === "POST") return await createCard(req, res);
    if (req.method === "GET") {
      const url = new URL(req.url || "/", "https://usesurprise.cv");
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
module.exports._test = { validateCreate, makeSlug, mapPublicCard, isTableMissing, isColumnMissing, encodeMemoryFallback, decodeMemory, wordCount, GROUPS, TONES, PALETTES, MOTIFS };
