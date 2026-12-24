const { configured, send } = require("./_lib");

// Reports only whether live mode is configured. Never leaks secret values.
module.exports = (req, res) => {
  send(res, 200, { configured: configured(), service: "surprise-gift-shop" });
};
