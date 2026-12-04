import assert from "node:assert/strict";
import { test } from "node:test";
import { checkContactRateLimit, MAX_GLOBAL, MAX_PER_IP, RATE_SCRIPT, WINDOW_MS } from "../src/lib/contact/rate-limit";

test("production shared rate limiting and fail-closed configuration", async (t) => {
  const original = { ...process.env };
  t.after(() => { process.env = original; });
  process.env = { ...process.env, NODE_ENV: "production" };
  delete process.env.RATE_LIMIT_REDIS_REST_URL;
  delete process.env.RATE_LIMIT_REDIS_REST_TOKEN;
  const request = new Request("https://alokvvs.dk/api/contact", { headers: { "x-real-ip": "192.0.2.1", "x-forwarded-for": "198.51.100.2" } });
  await assert.rejects(checkContactRateLimit(request));
  process.env.RATE_LIMIT_REDIS_REST_URL = "https://redis.example.invalid";
  process.env.RATE_LIMIT_REDIS_REST_TOKEN = "test-token";
  process.env.CONTACT_TRUSTED_IP_HEADER = "x-real-ip";
  const commands: unknown[][] = [];
  let result: unknown = [1, 1, 60000];
  t.mock.method(globalThis, "fetch", async (_url: unknown, options: RequestInit) => {
    commands.push(JSON.parse(String(options.body)));
    return Response.json({ result });
  });
  assert.deepEqual(await checkContactRateLimit(request), { allowed: true, retryAfter: 60 });
  assert.equal(commands[0][0], "EVAL");
  assert.equal(commands[0][1], RATE_SCRIPT);
  assert.ok(!JSON.stringify(commands[0]).includes("192.0.2.1"));
  result = [6, 6, 59000];
  assert.deepEqual(await checkContactRateLimit(request), { allowed: false, retryAfter: 59 });
  result = [1, 51, 59000];
  assert.equal((await checkContactRateLimit(request)).allowed, false);
  result = "invalid";
  await assert.rejects(checkContactRateLimit(request));
  await assert.rejects(checkContactRateLimit(new Request(request.url, { headers: { "x-forwarded-for": "192.0.2.1" } })));
  await assert.rejects(checkContactRateLimit(new Request(request.url, { headers: { "x-real-ip": "192.0.2.1, 192.0.2.2" } })));
  process.env.CONTACT_TRUSTED_IP_HEADER = "x-forwarded-for";
  await assert.rejects(checkContactRateLimit(request));
});

test("development limit ignores spoofed forwarding headers and expires", async (t) => {
  const original = { ...process.env };
  process.env = { ...process.env, NODE_ENV: "test" };
  t.after(() => { process.env = original; });
  let now = 100000;
  t.mock.method(Date, "now", () => now);
  for (let i = 0; i < 6; i++) {
    const result = await checkContactRateLimit(new Request("http://localhost/api/contact", { headers: { "x-forwarded-for": `192.0.2.${i}` } }));
    assert.equal(result.allowed, i < 5);
  }
  now += 60000;
  assert.equal((await checkContactRateLimit(new Request("http://localhost/api/contact"))).allowed, true);
});

// ---------------------------------------------------------------------------
// Phase 4 regression tests. Everything below runs against MOCKS: a fake fetch and an
// in-memory model of the Redis script. Real atomicity/expiry of the hosted Redis and the
// hosting platform's IP header must be verified on the actual deployment.
// ---------------------------------------------------------------------------

/** In-memory model of RATE_SCRIPT (INCR + PEXPIRE-if-no-TTL + PTTL), atomic per call like Redis EVAL. */
function fakeRedis(clock: () => number) {
  const keys = new Map<string, { value: number; expiresAt: number | null }>();
  const live = (k: string) => {
    const e = keys.get(k);
    if (e && e.expiresAt !== null && clock() >= e.expiresAt) keys.delete(k);
    return keys.get(k);
  };
  return {
    keys,
    eval(k1: string, k2: string, windowMs: number) {
      const out: number[] = [];
      for (const k of [k1, k2]) {
        const e = live(k) ?? { value: 0, expiresAt: null };
        e.value++;
        if (e.expiresAt === null) e.expiresAt = clock() + windowMs;
        keys.set(k, e);
        out.push(e.value);
      }
      const ttl = Math.max(...[k1, k2].map((k) => live(k)!.expiresAt! - clock()));
      return [...out, ttl];
    },
  };
}

function productionEnv(t: { after: (fn: () => void) => void }, header = "x-vercel-forwarded-for") {
  const original = { ...process.env };
  t.after(() => { process.env = original; });
  process.env = {
    ...process.env,
    NODE_ENV: "production",
    RATE_LIMIT_REDIS_REST_URL: "https://redis.example.invalid",
    RATE_LIMIT_REDIS_REST_TOKEN: "test-token",
    CONTACT_TRUSTED_IP_HEADER: header,
  };
}
const req = (headers: Record<string, string>) => new Request("https://alokvvs.dk/api/contact", { method: "POST", headers });

test("production: concurrent requests from one IP share one counter (mock store)", async (t) => {
  productionEnv(t);
  let now = 1_000_000;
  const redis = fakeRedis(() => now);
  t.mock.method(globalThis, "fetch", async (_u: unknown, o: RequestInit) => {
    const [, , , k1, k2, win] = JSON.parse(String(o.body));
    await new Promise((r) => setTimeout(r, Math.random() * 5)); // interleave
    return Response.json({ result: redis.eval(k1, k2, Number(win)) });
  });
  const results = await Promise.all(Array.from({ length: 20 }, () => checkContactRateLimit(req({ "x-vercel-forwarded-for": "203.0.113.7" }))));
  assert.equal(results.filter((r) => r.allowed).length, MAX_PER_IP);
  // Expiry: after the window the same IP is allowed again.
  now += WINDOW_MS;
  assert.equal((await checkContactRateLimit(req({ "x-vercel-forwarded-for": "203.0.113.7" }))).allowed, true);
});

test("production: global ceiling stops rotating IPs (mock store)", async (t) => {
  productionEnv(t);
  const redis = fakeRedis(() => 5_000_000);
  t.mock.method(globalThis, "fetch", async (_u: unknown, o: RequestInit) => {
    const [, , , k1, k2, win] = JSON.parse(String(o.body));
    return Response.json({ result: redis.eval(k1, k2, Number(win)) });
  });
  const results = await Promise.all(
    Array.from({ length: 60 }, (_, i) => checkContactRateLimit(req({ "x-vercel-forwarded-for": `198.51.100.${i + 1}` }))),
  );
  assert.equal(results.filter((r) => r.allowed).length, MAX_GLOBAL);
});

test("production: every key gets an expiry, even one that exists without TTL", () => {
  // Regression: the script must not rely on INCR returning 1 to set the expiry.
  assert.match(RATE_SCRIPT, /PTTL', KEYS\[1\]\) < 0 then redis\.call\('PEXPIRE', KEYS\[1\]/);
  assert.match(RATE_SCRIPT, /PTTL', KEYS\[2\]\) < 0 then redis\.call\('PEXPIRE', KEYS\[2\]/);
  assert.doesNotMatch(RATE_SCRIPT, /if count == 1/);
});

for (const [label, impl] of Object.entries({
  "network error": async () => { throw new TypeError("fetch failed"); },
  "timeout": async () => { throw new DOMException("The operation timed out.", "TimeoutError"); },
  "HTTP 500": async () => new Response("down", { status: 500 }),
  "Redis error reply": async () => Response.json({ error: "ERR something" }),
  "non-JSON reply": async () => new Response("<html>", { status: 200 }),
  "negative numbers": async () => Response.json({ result: [-1, 1, 1000] }),
}) as [string, () => Promise<Response>][]) {
  test(`production: unavailable store (${label}) fails closed`, async (t) => {
    productionEnv(t);
    t.mock.method(globalThis, "fetch", impl);
    await assert.rejects(checkContactRateLimit(req({ "x-vercel-forwarded-for": "203.0.113.7" })));
  });
}

test("production: only the configured platform header is trusted; IPv6 works; raw IP never leaves", async (t) => {
  productionEnv(t, "x-vercel-forwarded-for");
  const sent: string[] = [];
  t.mock.method(globalThis, "fetch", async (_u: unknown, o: RequestInit) => {
    sent.push(String(o.body));
    return Response.json({ result: [1, 1, 60000] });
  });
  // Spoofable headers are ignored when the trusted one is missing.
  await assert.rejects(checkContactRateLimit(req({ "x-forwarded-for": "203.0.113.7", "x-real-ip": "203.0.113.7" })));
  await assert.rejects(checkContactRateLimit(req({ "x-vercel-forwarded-for": "not-an-ip" })));
  await assert.rejects(checkContactRateLimit(req({ "x-vercel-forwarded-for": "203.0.113.7, 10.0.0.1" })));
  assert.equal((await checkContactRateLimit(req({ "x-vercel-forwarded-for": "2001:db8::1" }))).allowed, true);
  await checkContactRateLimit(req({ "x-vercel-forwarded-for": "203.0.113.8" }));
  assert.equal(sent.length, 2);
  assert.notEqual(JSON.parse(sent[0])[3], JSON.parse(sent[1])[3], "different IPs get different keys");
  assert.ok(!sent.join().includes("2001:db8::1") && !sent.join().includes("203.0.113.8"), "raw IP sent to store");
  // An untrusted header name in config is refused outright.
  process.env.CONTACT_TRUSTED_IP_HEADER = "x-forwarded-for";
  await assert.rejects(checkContactRateLimit(req({ "x-forwarded-for": "203.0.113.7" })));
});

test("development: counter survives module re-evaluation (Next dev reload)", async (t) => {
  const original = { ...process.env };
  process.env = { ...process.env, NODE_ENV: "test" };
  t.after(() => { process.env = original; });
  let now = 9_000_000;
  t.mock.method(Date, "now", () => now);
  (globalThis as { __alokContactRateWindow?: unknown }).__alokContactRateWindow = undefined;
  type RateModule = typeof import("../src/lib/contact/rate-limit");
  // A query string forces a separate module instance (the URL is the module cache key).
  const load = (n: number): Promise<RateModule> => import(`../src/lib/contact/rate-limit.ts?instance=${n}`);
  const first = await load(1);
  for (let i = 0; i < MAX_PER_IP; i++) assert.equal((await first.checkContactRateLimit(req({}))).allowed, true);
  // A fresh module instance, as the dev server creates after a file change:
  const second = await load(2);
  assert.notEqual(first.checkContactRateLimit, second.checkContactRateLimit, "expected a separate module instance");
  assert.equal((await second.checkContactRateLimit(req({}))).allowed, false, "counter was reset by re-evaluation");
  now += WINDOW_MS;
  assert.equal((await second.checkContactRateLimit(req({}))).allowed, true);
});
