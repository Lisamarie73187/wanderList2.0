import { describe, expect, it } from 'vitest';
import { toWebLink } from './toWebLink.ts';

describe('toWebLink', () => {
  it('keeps http and https links', () => {
    expect(toWebLink('https://example.com/menu')).toBe(
      'https://example.com/menu',
    );
    expect(toWebLink('http://example.com')).toBe('http://example.com');
  });

  it('drops links that are not web pages', () => {
    expect(toWebLink('javascript:alert(1)')).toBeNull();
    expect(toWebLink('mailto:hi@example.com')).toBeNull();
  });

  it('drops missing or broken links', () => {
    expect(toWebLink(null)).toBeNull();
    expect(toWebLink('')).toBeNull();
    expect(toWebLink('not a url')).toBeNull();
  });
});
