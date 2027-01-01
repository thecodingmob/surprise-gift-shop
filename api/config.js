const { configured, send } = require("./_lib");

// Reports only whether live mode is configured, plus the PUBLIC
// Turnstile site key when CAPTCHA is switched on. The site key is
// designed to be public; the secret key never leaves Supabase.
module.exports = (req, res) => {
  send(res, 200, {
    configured: configured(),
    service: "surprise-gift-shop",
    turnstileSiteKey: process.env.TURNSTILE_SITE_KEY || ""
  },
    "public, max-age=60, s-maxage=300, stale-while-revalidate=3600");
};
