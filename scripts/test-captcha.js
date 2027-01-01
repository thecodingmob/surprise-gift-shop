// Mock-fetch test: backend forwards captcha_token only when supplied.
process.env.SUPABASE_URL = "https://example.supabase.co";
process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-key";
process.env.ADMIN_EMAILS = "admin@example.com";
process.env.TURNSTILE_SITE_KEY = "test-site-key";

const calls = [];
global.fetch = async (url, opts = {}) => {
  const body = opts.body ? JSON.parse(opts.body) : null;
  calls.push({ url: String(url), method: opts.method || "GET", body });
  let data = {};
  if (String(url).includes("/auth/v1/token")) data = { access_token: "tok", refresh_token: "ref", expires_in: 3600 };
  else if (String(url).includes("/auth/v1/signup")) data = { id: "user-1", email: body && body.email, identities: [{}] };
  else if (String(url).includes("/auth/v1/user")) data = { id: "user-1", email: "vendor@example.com", user_metadata: {} };
  else if (String(url).includes("/rest/v1/profiles")) data = [{ id: "user-1", role: "vendor", vendor_id: "v1" }];
  else if (String(url).includes("/rest/v1/vendors")) data = [];
  return { ok: true, status: 200, json: async () => data, text: async () => JSON.stringify(data) };
};

function mockRes() {
  return {
    statusCode: 0, body: null,
    status(c) { this.statusCode = c; return this; },
    setHeader() { return this; },
    end(s) { this.body = JSON.parse(s); }
  };
}
const req = (body) => ({ method: "POST", headers: { "x-forwarded-for": "1.2.3.4" }, body });
const assert = (cond, msg) => { if (!cond) { console.error("FAIL:", msg); process.exitCode = 1; } else console.log("ok:", msg); };
const lastBody = (frag) => { const c = [...calls].reverse().find((x) => x.url.includes(frag)); return c && c.body; };

(async () => {
  const auth = require("../api/auth.js");
  const cardAuth = require("../api/card-auth.js");
  const config = require("../api/config.js");

  // config exposes public site key only
  let res = mockRes(); config({ method: "GET", headers: {} }, res);
  assert(res.body.turnstileSiteKey === "test-site-key", "config exposes turnstileSiteKey");
  assert(!JSON.stringify(res.body).includes("test-service-key"), "config leaks no secret");

  // vendor login WITH token
  calls.length = 0; res = mockRes();
  await auth(req({ action: "login", email: "vendor@example.com", password: "password123", captchaToken: "tok-abc" }), res);
  assert(lastBody("/auth/v1/token").gotrue_meta_security.captcha_token === "tok-abc", "vendor login forwards captcha_token");

  // vendor login WITHOUT token -> field omitted entirely
  calls.length = 0; res = mockRes();
  await auth(req({ action: "login", email: "vendor@example.com", password: "password123" }), res);
  assert(!("gotrue_meta_security" in lastBody("/auth/v1/token")), "vendor login omits captcha when absent");

  // empty token -> omitted
  calls.length = 0; res = mockRes();
  await auth(req({ action: "login", email: "vendor@example.com", password: "password123", captchaToken: "  " }), res);
  assert(!("gotrue_meta_security" in lastBody("/auth/v1/token")), "empty token omitted");

  // sender signup + login with token
  calls.length = 0; res = mockRes();
  await cardAuth(req({ action: "sender-signup", name: "Test", email: "sender@example.com", password: "password123", captchaToken: "tok-signup" }), res);
  assert(lastBody("/auth/v1/signup").gotrue_meta_security.captcha_token === "tok-signup", "sender signup forwards captcha_token");
  assert(lastBody("/auth/v1/signup").data.account_type === "sender", "sender signup metadata preserved");

  calls.length = 0; res = mockRes();
  await cardAuth(req({ action: "sender-login", email: "sender@example.com", password: "password123", captchaToken: "tok-login" }), res);
  assert(lastBody("/auth/v1/token").gotrue_meta_security.captcha_token === "tok-login", "sender login forwards captcha_token");

  // password reset with and without token
  calls.length = 0; res = mockRes();
  await cardAuth(req({ action: "request-reset", email: "sender@example.com", captchaToken: "tok-reset" }), res);
  assert(lastBody("/auth/v1/recover").gotrue_meta_security.captcha_token === "tok-reset", "password reset forwards captcha_token");

  calls.length = 0; res = mockRes();
  await auth(req({ action: "request-reset", email: "vendor@example.com" }), res);
  assert(lastBody("/auth/v1/recover") && !("gotrue_meta_security" in lastBody("/auth/v1/recover")), "password reset omits captcha when absent");

  console.log(process.exitCode ? "SOME TESTS FAILED" : "ALL TESTS PASSED");
})();
