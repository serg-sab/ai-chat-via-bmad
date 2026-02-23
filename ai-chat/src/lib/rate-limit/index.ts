import { RATE_LIMITS } from '@/config/constants';

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

// In-memory store (use Redis in production)
const rateLimitStore = new Map<string, RateLimitEntry>();

function getHourKey(): number {
  const now = new Date();
  now.setMinutes(0, 0, 0);
  return now.getTime();
}

export interface RateLimitResult {
  success: boolean;
  remaining: number;
  limit: number;
  resetAt: Date;
}

export function checkRateLimit(
  identifier: string,
  isAuthenticated: boolean
): RateLimitResult {
  const limit = isAuthenticated
    ? RATE_LIMITS.AUTHENTICATED.MESSAGES_PER_HOUR
    : RATE_LIMITS.ANONYMOUS.MESSAGES_PER_HOUR;

  const hourKey = getHourKey();
  const key = `${identifier}:${hourKey}`;

  const entry = rateLimitStore.get(key);
  const resetAt = new Date(hourKey + 60 * 60 * 1000);

  if (!entry || entry.resetAt !== hourKey) {
    // New hour, reset counter
    rateLimitStore.set(key, { count: 1, resetAt: hourKey });
    return {
      success: true,
      remaining: limit - 1,
      limit,
      resetAt,
    };
  }

  if (entry.count >= limit) {
    return {
      success: false,
      remaining: 0,
      limit,
      resetAt,
    };
  }

  entry.count += 1;
  rateLimitStore.set(key, entry);

  return {
    success: true,
    remaining: limit - entry.count,
    limit,
    resetAt,
  };
}

export function getRateLimitStatus(
  identifier: string,
  isAuthenticated: boolean
): RateLimitResult {
  const limit = isAuthenticated
    ? RATE_LIMITS.AUTHENTICATED.MESSAGES_PER_HOUR
    : RATE_LIMITS.ANONYMOUS.MESSAGES_PER_HOUR;

  const hourKey = getHourKey();
  const key = `${identifier}:${hourKey}`;
  const entry = rateLimitStore.get(key);
  const resetAt = new Date(hourKey + 60 * 60 * 1000);

  if (!entry || entry.resetAt !== hourKey) {
    return {
      success: true,
      remaining: limit,
      limit,
      resetAt,
    };
  }

  return {
    success: entry.count < limit,
    remaining: Math.max(0, limit - entry.count),
    limit,
    resetAt,
  };
}

// Cleanup old entries periodically
setInterval(() => {
  const currentHour = getHourKey();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt < currentHour) {
      rateLimitStore.delete(key);
    }
  }
}, 60 * 60 * 1000); // Every hour
