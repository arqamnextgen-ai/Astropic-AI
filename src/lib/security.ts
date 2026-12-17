import crypto from "crypto";

export function generateApiKey(environment: "live" | "test" = "live"): {
  rawKey: string;
  keyPrefix: string;
  keyHash: string;
} {
  const randomBytes = crypto.randomBytes(24).toString("hex");
  const rawKey = `ast_${environment}_${randomBytes}`;
  const keyPrefix = rawKey.slice(0, 14); // e.g. "ast_live_a89f"
  const keyHash = hashApiKey(rawKey);
  return { rawKey, keyPrefix, keyHash };
}

export function hashApiKey(rawKey: string): string {
  return crypto.createHash("sha256").update(rawKey).digest("hex");
}

// In-memory token bucket rate limiter for demonstration & server actions
interface RateLimitEntry {
  tokens: number;
  lastRefill: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

export function checkRateLimit(
  identifier: string,
  capacity = 20,
  fillRatePerSec = 2
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(identifier) || {
    tokens: capacity,
    lastRefill: now,
  };

  const elapsedSec = (now - entry.lastRefill) / 1000;
  entry.tokens = Math.min(capacity, entry.tokens + elapsedSec * fillRatePerSec);
  entry.lastRefill = now;

  if (entry.tokens >= 1) {
    entry.tokens -= 1;
    rateLimitStore.set(identifier, entry);
    return { allowed: true, remaining: Math.floor(entry.tokens) };
  } else {
    rateLimitStore.set(identifier, entry);
    return { allowed: false, remaining: 0 };
  }
}
