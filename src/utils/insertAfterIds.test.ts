import { describe, expect, it } from 'vitest';
import { insertAfterIds } from './insertAfterIds.ts';

describe('insertAfterIds', () => {
  it('puts each new id right after the stop it follows', () => {
    expect(
      insertAfterIds(
        ['trail', 'winery', 'hotel'],
        [
          { id: 'lunch', afterId: 'trail' },
          { id: 'coffee', afterId: 'winery' },
        ],
      ),
    ).toEqual(['trail', 'lunch', 'winery', 'coffee', 'hotel']);
  });

  it('keeps the chosen order for two places after the same stop', () => {
    expect(
      insertAfterIds(
        ['trail', 'hotel'],
        [
          { id: 'lunch', afterId: 'trail' },
          { id: 'dessert', afterId: 'trail' },
        ],
      ),
    ).toEqual(['trail', 'lunch', 'dessert', 'hotel']);
  });

  it('adds an id whose stop is gone at the end', () => {
    expect(
      insertAfterIds(['trail'], [{ id: 'lunch', afterId: 'missing' }]),
    ).toEqual(['trail', 'lunch']);
  });
});
