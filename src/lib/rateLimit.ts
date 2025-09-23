import type { NextRequest } from 'next/server';

// Simple in-memory store for demonstration (use Redis or similar in production)
const rateLimitStore = new Map<string, { count: number; last: number }>();

export interface RateLimitOptions {
  windowMs: number; // e.g. 60_000 for 1 minute
  max: number; // max requests per window
  keyGenerator?: (req: NextRequest) => string;
}

export function rateLimit({ windowMs, max, keyGenerator }: RateLimitOptions) {
  return (req: NextRequest) => {
  // Use x-forwarded-for or fallback to 'unknown'
  let ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (!ip) ip = 'unknown';
  const key = keyGenerator ? keyGenerator(req) : ip;
    const now = Date.now();
    const entry = rateLimitStore.get(key);
    if (!entry || now - entry.last > windowMs) {
      rateLimitStore.set(key, { count: 1, last: now });
      return { allowed: true, remaining: max - 1 };
    }
    if (entry.count >= max) {
      return { allowed: false, remaining: 0 };
    }
    entry.count++;
    rateLimitStore.set(key, entry);
    return { allowed: true, remaining: max - entry.count };
  };
}
