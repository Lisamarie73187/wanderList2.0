import { describe, expect, it } from 'vitest';
import { parseExploreRequest } from './parseExploreRequest.ts';

const AREA = { north: 32.85, south: 32.6, east: -117.0, west: -117.3 };

describe('parseExploreRequest', () => {
  it('returns the trimmed query and the area', () => {
    expect(parseExploreRequest({ ...AREA, query: '  coffee shop ' })).toEqual({
      query: 'coffee shop',
      area: AREA,
    });
  });

  it('rejects a missing, blank, or too short query', () => {
    expect(parseExploreRequest(AREA)).toBeNull();
    expect(parseExploreRequest({ ...AREA, query: '   ' })).toBeNull();
    expect(parseExploreRequest({ ...AREA, query: 'a' })).toBeNull();
  });

  it('rejects a query that is too long', () => {
    expect(parseExploreRequest({ ...AREA, query: 'a'.repeat(81) })).toBeNull();
  });

  it('rejects a query that is not text', () => {
    expect(parseExploreRequest({ ...AREA, query: 42 })).toBeNull();
  });

  it('rejects a bad or oversized area', () => {
    expect(parseExploreRequest({ query: 'coffee' })).toBeNull();
    expect(
      parseExploreRequest({
        query: 'coffee',
        north: 40,
        south: 30,
        east: -110,
        west: -120,
      }),
    ).toBeNull();
  });

  it('rejects anything that is not an object', () => {
    expect(parseExploreRequest(null)).toBeNull();
    expect(parseExploreRequest('coffee')).toBeNull();
  });
});
