import { describe, expect, it } from 'vitest';
import { createPlace } from '../../../../test/createPlace.ts';
import { getPlaceLinks } from './getPlaceLinks.ts';

const getTexts = (links: { text: string }[]) => links.map(({ text }) => text);

describe('getPlaceLinks', () => {
  it('always includes directions to the place coordinates', () => {
    const place = { ...createPlace('a', 1, 0), lat: 32.7, lng: -117.1 };
    const [directions] = getPlaceLinks(place);

    expect(directions.text).toBe('Directions');
    expect(directions.href).toContain('destination=32.7,-117.1');
    expect(directions.isExternal).toBe(true);
  });

  it('adds website and call links only when the place has them', () => {
    const place = {
      ...createPlace('a', 1, 0),
      website: 'https://example.com',
      phone: '+1 619 555 0100',
    };
    const links = getPlaceLinks(place);

    expect(getTexts(links)).toEqual(['Website', 'Call', 'Directions']);
    expect(links[1].href).toBe('tel:+1 619 555 0100');
    expect(links[1].isExternal).toBe(false);
  });

  it('skips website and call when they are missing', () => {
    expect(getTexts(getPlaceLinks(createPlace('a', 1, 0)))).toEqual([
      'Directions',
    ]);
  });
});
