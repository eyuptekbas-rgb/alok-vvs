import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import type { RateResult } from "./handler";

export const WINDOW_MS = 60_000;
export const MAX_PER_IP = 5;
export const MAX_GLOBAL = 50;
const MAX = MAX_PER_IP;

// Development counter lives on globalThis: the Next dev server re-evaluates server modules
// after file changes, which silently reset a module-level counter (documented in CHECKLIST.md).
type LocalWindow = { count: number; resetAt: number };
const store = globalThis as typeof globalThis & { __alokContactRateWindow?: LocalWindow };

// Atomic shared counters with expiry, including a global ceiling for rotating IPs.
// Expiry is (re)applied whenever a key has none (PTTL < 0), so a key can never be left
// without a TTL and block the form permanently.
export const RATE_SCRIPT = `
local count = redis.call('INCR', KEYS[1])
if redis.call('PTTL', KEYS[1]) < 0 then redis.call('PEXPIRE', KEYS[1], ARGV[1]) end
local global = redis.call('INCR', KEYS[2])
if redis.call('PTTL', KEYS[2]) < 0 then redis.call('PEXPIRE', KEYS[2], ARGV[1]) end
local ttl = math.max(redis.call('PTTL', KEYS[1]), redis.call('PTTL', KEYS[2]))
return {count, global, ttl}
`;

export async function checkContactRateLimit(request: Request): Promise<RateResult> {
  if (process.env.NODE_ENV !== "production") {
    // Never trust forwarded headers on a directly exposed development server.
    const now = Date.now();
    let local = store.__alokContactRateWindow;
    if (!local || now >= local.resetAt) local = store.__alokContactRateWindow = { count: 0, resetAt: now + WINDOW_MS };
    local.count++;
    return { allowed: local.count <= MAX, retryAfter: Math.max(1, Math.ceil((local.resetAt - now) / 1000)) };
  }
  const url = process.env.RATE_LIMIT_REDIS_REST_URL;
  const token = process.env.RATE_LIMIT_REDIS_REST_TOKEN;
  const header = process.env.CONTACT_TRUSTED_IP_HEADER;
  // The chosen ingress MUST overwrite this header and prevent direct origin access.
  if (!url || !url.startsWith("https://") || !token || !["x-vercel-forwarded-for", "x-real-ip"].includes(header || "")) {
    throw new Error("Production rate limiting is not configured");
  }
  const ip = request.headers.get(header!)?.trim();
  if (!ip || !isIP(ip)) throw new Error("Trusted client address missing");
  const key = createHmac("sha256", token).update(ip).digest("hex");
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(["EVAL", RATE_SCRIPT, "2", `contact:ip:${key}`, "contact:global", String(WINDOW_MS)]),
    signal: AbortSignal.timeout(3000),
    cache: "no-store",
    redirect: "error",
  });
  if (!response.ok) throw new Error("Rate limit store unavailable");
  const data = await response.json();
  if (data.error || !Array.isArray(data.result) || data.result.length !== 3 || !data.result.every((n: unknown) => Number.isSafeInteger(n) && Number(n) >= 0)) {
    throw new Error("Invalid rate limit response");
  }
  const [count, globalCount, ttl] = data.result as number[];
  return { allowed: count <= MAX && globalCount <= MAX_GLOBAL, retryAfter: Math.max(1, Math.ceil(ttl / 1000)) };
}
