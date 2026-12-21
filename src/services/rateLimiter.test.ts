import { describe, expect, it } from 'vitest';
import { createRateLimiter } from './rateLimiter.ts';

const WINDOW_MS = 60_000;

describe('createRateLimiter', () => {
  it('allows requests up to the limit and blocks the next one', () => {
    const check = createRateLimiter({ limit: 3, windowMs: WINDOW_MS });

    expect(check('a', 0).isAllowed).toBe(true);
    expect(check('a', 1).isAllowed).toBe(true);
    expect(check('a', 2).isAllowed).toBe(true);
    expect(check('a', 3).isAllowed).toBe(false);
  });

  it('tells the caller how long to wait', () => {
    const check = createRateLimiter({ limit: 1, windowMs: WINDOW_MS });

    check('a', 0);

    expect(check('a', 10_000).retryAfterSeconds).toBe(50);
  });

  it('allows requests again once the window has passed', () => {
    const check = createRateLimiter({ limit: 1, windowMs: WINDOW_MS });

    check('a', 0);

    expect(check('a', WINDOW_MS - 1).isAllowed).toBe(false);
    expect(check('a', WINDOW_MS).isAllowed).toBe(true);
  });

  it('counts each key separately', () => {
    const check = createRateLimiter({ limit: 1, windowMs: WINDOW_MS });

    check('a', 0);

    expect(check('b', 1).isAllowed).toBe(true);
    expect(check('a', 2).isAllowed).toBe(false);
  });

  it('does not count blocked requests against the window', () => {
    const check = createRateLimiter({ limit: 1, windowMs: WINDOW_MS });

    check('a', 0);
    check('a', 30_000);

    expect(check('a', WINDOW_MS).isAllowed).toBe(true);
  });

  it('forgets keys whose window has fully passed', () => {
    const check = createRateLimiter({ limit: 1, windowMs: WINDOW_MS });

    check('a', 0);
    check('b', WINDOW_MS * 2);

    expect(check('a', WINDOW_MS * 2 + 1).isAllowed).toBe(true);
  });

  it('keeps memory bounded when many different keys arrive', () => {
    const check = createRateLimiter({ limit: 1, windowMs: WINDOW_MS });

    for (let count = 0; count < 10_500; count += 1) {
      check(`key-${count}`, count);
    }

    expect(check('key-10499', 10_600).isAllowed).toBe(false);
    expect(check('key-0', 10_601).isAllowed).toBe(true);
  });
});
