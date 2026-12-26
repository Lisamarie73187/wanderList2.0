import { describe, expect, it } from 'vitest';
import { parseReasonsRequest } from './parseReasonsRequest.ts';

const place = {
  id: 'a',
  name: 'Bean There',
  placeType: 'Coffee shop',
  summary: 'Local roaster with pastries.',
  address: '1 Main St',
};

describe('parseReasonsRequest', () => {
  it('accepts a category and places', () => {
    expect(
      parseReasonsRequest({
        category: ' Coffee shops ',
        places: [place, { ...place, id: 'b', placeType: null, summary: null }],
      }),
    ).toEqual({
      category: 'Coffee shops',
      places: [place, { ...place, id: 'b', placeType: null, summary: null }],
    });
  });

  it('rejects a missing category or an empty list', () => {
    expect(parseReasonsRequest({ places: [place] })).toBeNull();
    expect(parseReasonsRequest({ category: 'Coffee', places: [] })).toBeNull();
  });

  it('rejects more than ten places', () => {
    const places = Array.from({ length: 11 }, (_, i) => ({
      ...place,
      id: `p${i}`,
    }));

    expect(parseReasonsRequest({ category: 'Coffee', places })).toBeNull();
  });

  it('rejects a bad place', () => {
    expect(
      parseReasonsRequest({
        category: 'Coffee',
        places: [{ ...place, summary: 'x'.repeat(401) }],
      }),
    ).toBeNull();
    expect(
      parseReasonsRequest({
        category: 'Coffee',
        places: [{ ...place, name: 5 }],
      }),
    ).toBeNull();
    expect(
      parseReasonsRequest({ category: 'Coffee', places: ['x'] }),
    ).toBeNull();
  });

  it('rejects text that is too long', () => {
    expect(
      parseReasonsRequest({
        category: 'Coffee',
        places: [{ ...place, address: 'x'.repeat(201) }],
      }),
    ).toBeNull();
  });

  it('rejects anything that is not an object', () => {
    expect(parseReasonsRequest(null)).toBeNull();
    expect(parseReasonsRequest('x')).toBeNull();
  });
});
