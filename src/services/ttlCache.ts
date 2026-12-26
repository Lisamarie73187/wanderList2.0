export interface TtlCacheOptions {
  ttlMs: number;
  maxEntries: number;
}

interface Entry<Value> {
  value: Value;
  expiresAt: number;
}

export const createTtlCache = <Value>({
  ttlMs,
  maxEntries,
}: TtlCacheOptions) => {
  const entries = new Map<string, Entry<Value>>();

  const get = (key: string, now = Date.now()): Value | undefined => {
    const entry = entries.get(key);

    if (!entry) {
      return undefined;
    }

    if (entry.expiresAt <= now) {
      entries.delete(key);
      return undefined;
    }

    return entry.value;
  };

  const evictOldestIfFull = (key: string) => {
    if (entries.has(key) || entries.size < maxEntries) {
      return;
    }

    const oldestKey = entries.keys().next().value;

    if (oldestKey !== undefined) {
      entries.delete(oldestKey);
    }
  };

  const set = (key: string, value: Value, now = Date.now()) => {
    evictOldestIfFull(key);
    entries.delete(key);
    entries.set(key, { value, expiresAt: now + ttlMs });
  };

  const clear = () => entries.clear();

  return { get, set, clear };
};
