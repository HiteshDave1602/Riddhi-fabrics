/**
 * Small in-memory sliding-window rate limiter (no external service).
 *
 * Limits are kept per server instance. On Vercel, warm instances are reused,
 * so this reliably stops bursts from one visitor. It is not a global
 * guarantee across every instance and cold start, but for a low-traffic RFQ
 * form, together with the honeypot, it is enough to stop the form being used
 * to send mail in bulk.
 */

const hits = new Map<string, number[]>();
let lastSweep = 0;

function sweep(now: number, windowMs: number) {
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  for (const [key, times] of hits) {
    if (!times.length || now - times[times.length - 1] >= windowMs) hits.delete(key);
  }
}

/**
 * Checks every key; if none is over `limit` hits within `windowMs`, records one
 * hit on each key and returns 0. Otherwise records nothing and returns the
 * number of seconds until the busiest key frees up.
 */
export function rateLimit(keys: string[], limit: number, windowMs: number, now = Date.now()): number {
  sweep(now, windowMs);

  let retryAfterMs = 0;
  const recent = keys.map((key) => {
    const times = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (times.length >= limit) retryAfterMs = Math.max(retryAfterMs, times[0] + windowMs - now);
    return [key, times] as const;
  });

  if (retryAfterMs > 0) return Math.ceil(retryAfterMs / 1000);

  for (const [key, times] of recent) hits.set(key, [...times, now]);
  return 0;
}
