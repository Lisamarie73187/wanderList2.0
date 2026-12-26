import { describe, expect, it } from 'vitest';
import type { PlaceFacts } from '../types/placeFacts.ts';
import { parseReasons } from './parseReasons.ts';

const places: PlaceFacts[] = [
  {
    id: 'a',
    name: 'Bean There',
    placeType: 'Coffee shop',
    summary: 'Roaster open since 2010 with 3 patios.',
    address: '1 Main St, Davis, CA',
  },
  {
    id: 'b',
    name: 'Cafe 21',
    placeType: null,
    summary: null,
    address: '21 Oak Ave',
  },
];

const reply = (items: unknown) => JSON.stringify(items);

describe('parseReasons', () => {
  it('keeps a reason that only uses the given facts', () => {
    expect(
      parseReasons(
        reply([
          { id: 'a', reason: 'Coffee shop roaster on Main St in Davis.' },
        ]),
        places,
      ),
    ).toEqual([
      { id: 'a', reason: 'Coffee shop roaster on Main St in Davis.' },
    ]);
  });

  it('allows numbers that appear in the name or address', () => {
    expect(
      parseReasons(
        reply([{ id: 'b', reason: 'Cafe 21 sits right on Oak Ave.' }]),
        places,
      ),
    ).toHaveLength(1);
  });

  it('drops a reason for a place that was not sent', () => {
    expect(
      parseReasons(
        reply([{ id: 'zzz', reason: 'A great place for a coffee break.' }]),
        places,
      ),
    ).toEqual([]);
  });

  it('drops a reason with a number that was not given', () => {
    expect(
      parseReasons(
        reply([{ id: 'a', reason: 'Roaster with 9 patios in town.' }]),
        places,
      ),
    ).toEqual([]);
    expect(
      parseReasons(
        reply([{ id: 'b', reason: 'Open since 1998 on Oak Ave.' }]),
        places,
      ),
    ).toEqual([]);
  });

  it('drops any mention of a rating or stars', () => {
    const claims = [
      'Top-rated coffee shop on Main St in Davis.',
      'A 4.6 rating makes this Davis roaster a pick.',
      'Five stars for this roaster on Main St.',
      'Highly rated roaster with pastries in Davis.',
    ];

    expect(
      parseReasons(
        reply(claims.map((reason) => ({ id: 'a', reason }))),
        places,
      ),
    ).toEqual([]);
  });

  it('allows numbers that appear in the description', () => {
    expect(
      parseReasons(
        reply([{ id: 'a', reason: 'Roaster with 3 patios on Main St.' }]),
        places,
      ),
    ).toHaveLength(1);
  });

  it('drops claims about hours, prices, menus and reviews', () => {
    const claims = [
      'Open late for night owls in Davis.',
      'Cheap eats near the center of town.',
      'Famous for its flat white drinks.',
      'Reviewers love the friendly staff here.',
      'Under $10 for a full coffee order.',
    ];

    expect(
      parseReasons(
        reply(claims.map((reason) => ({ id: 'a', reason }))),
        places,
      ),
    ).toEqual([]);
  });

  it('drops reasons that are too short or too long', () => {
    expect(
      parseReasons(
        reply([
          { id: 'a', reason: 'Good.' },
          { id: 'b', reason: 'x'.repeat(141) },
        ]),
        places,
      ),
    ).toEqual([]);
  });

  it('keeps only the first reason for a place', () => {
    const result = parseReasons(
      reply([
        { id: 'a', reason: 'A friendly spot in Davis for coffee.' },
        { id: 'a', reason: 'Another cozy stop on Main St.' },
      ]),
      places,
    );

    expect(result).toEqual([
      { id: 'a', reason: 'A friendly spot in Davis for coffee.' },
    ]);
  });

  it('reads a reply wrapped in extra text', () => {
    expect(
      parseReasons(
        `Here you go: ${reply([{ id: 'a', reason: 'A cozy coffee stop in Davis.' }])}`,
        places,
      ),
    ).toHaveLength(1);
  });

  it('throws when the reply is not a list', () => {
    expect(() => parseReasons('no list here', places)).toThrow();
    expect(() => parseReasons('{"id":"a"}', places)).toThrow();
  });

  it('skips entries that are not objects or have no text', () => {
    expect(
      parseReasons(
        reply(['x', null, { id: 'a' }, { id: 'a', reason: 5 }]),
        places,
      ),
    ).toEqual([]);
  });
});
