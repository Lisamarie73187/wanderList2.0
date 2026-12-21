const MAX_TRACKED_KEYS = 10_000;

export interface RateLimiterOptions {
  limit: number;
  windowMs: number;
}

export interface RateLimitResult {
  isAllowed: boolean;
  retryAfterSeconds: number;
}

export const createRateLimiter = ({ limit, windowMs }: RateLimiterOptions) => {
  const hitsByKey = new Map<string, number[]>();
  let lastPrunedAt = 0;

  const pruneExpired = (now: number) => {
    hitsByKey.forEach((hits, key) => {
      if (hits.every((hit) => now - hit >= windowMs)) {
        hitsByKey.delete(key);
      }
    });
    lastPrunedAt = now;
  };

  const evictOldestIfFull = (key: string) => {
    if (hitsByKey.has(key) || hitsByKey.size < MAX_TRACKED_KEYS) {
      return;
    }

    const oldestKey = hitsByKey.keys().next().value;

    if (oldestKey !== undefined) {
      hitsByKey.delete(oldestKey);
    }
  };

  const remember = (key: string, hits: number[]) => {
    hitsByKey.delete(key);
    hitsByKey.set(key, hits);
  };

  return (key: string, now = Date.now()): RateLimitResult => {
    if (now - lastPrunedAt >= windowMs) {
      pruneExpired(now);
    }

    const recent = (hitsByKey.get(key) ?? []).filter(
      (hit) => now - hit < windowMs,
    );

    evictOldestIfFull(key);

    if (recent.length >= limit) {
      remember(key, recent);

      return {
        isAllowed: false,
        retryAfterSeconds: Math.ceil((recent[0] + windowMs - now) / 1000),
      };
    }

    remember(key, [...recent, now]);

    return { isAllowed: true, retryAfterSeconds: 0 };
  };
};
