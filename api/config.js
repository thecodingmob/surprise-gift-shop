const { configured, send } = require("./_lib");

// Reports only whether live mode is configured. Never leaks secret values.
module.exports = (req, res) => {
  send(res, 200, { configured: configured(), service: "surprise-gift-shop" },
    "public, max-age=60, s-maxage=300, stale-while-revalidate=3600");
};
