import { describe, expect, it } from 'vitest';
import { createTtlCache } from './ttlCache.ts';

describe('createTtlCache', () => {
  it('returns a stored value until it expires', () => {
    const cache = createTtlCache<string>({ ttlMs: 1000, maxEntries: 5 });

    cache.set('a', 'one', 0);

    expect(cache.get('a', 999)).toBe('one');
    expect(cache.get('a', 1000)).toBeUndefined();
  });

  it('keeps a stored null as a real answer', () => {
    const cache = createTtlCache<string | null>({ ttlMs: 1000, maxEntries: 5 });

    cache.set('a', null, 0);

    expect(cache.get('a', 10)).toBeNull();
    expect(cache.get('missing', 10)).toBeUndefined();
  });

  it('drops the oldest entry when full', () => {
    const cache = createTtlCache<string>({ ttlMs: 1000, maxEntries: 2 });

    cache.set('a', '1', 0);
    cache.set('b', '2', 0);
    cache.set('c', '3', 0);

    expect(cache.get('a', 1)).toBeUndefined();
    expect(cache.get('b', 1)).toBe('2');
    expect(cache.get('c', 1)).toBe('3');
  });

  it('does not evict when overwriting an existing key', () => {
    const cache = createTtlCache<string>({ ttlMs: 1000, maxEntries: 2 });

    cache.set('a', '1', 0);
    cache.set('b', '2', 0);
    cache.set('a', '3', 0);

    expect(cache.get('a', 1)).toBe('3');
    expect(cache.get('b', 1)).toBe('2');
  });
});
