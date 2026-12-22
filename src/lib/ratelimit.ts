// Sliding-window rate limiter kept in memory per server instance.
// Good enough for a portfolio on Vercel; for strict global limits, swap the
// Map for a shared store such as Upstash Redis behind the same interface.

type Window = { hits: number[] };
const buckets = new Map<string, Window>();

export const RULES = [
  { windowMs: 60_000, max: 8 },
  { windowMs: 24 * 60 * 60_000, max: 60 },
];

export function rateLimit(key: string, now = Date.now()): { ok: boolean; retryAfter: number } {
  const longest = Math.max(...RULES.map((r) => r.windowMs));
  const b = buckets.get(key) ?? { hits: [] };
  b.hits = b.hits.filter((t) => now - t < longest);
  for (const r of RULES) {
    const inWindow = b.hits.filter((t) => now - t < r.windowMs);
    if (inWindow.length >= r.max) {
      buckets.set(key, b);
      return { ok: false, retryAfter: Math.ceil((inWindow[0] + r.windowMs - now) / 1000) };
    }
  }
  b.hits.push(now);
  buckets.set(key, b);
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) if (!v.hits.some((t) => now - t < longest)) buckets.delete(k);
  }
  return { ok: true, retryAfter: 0 };
}
