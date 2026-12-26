import { describe, expect, it } from 'vitest';
import type { PlaceFacts } from '../types/placeFacts.ts';
import { parseReasons } from './parseReasons.ts';

const places: PlaceFacts[] = [
  { id: 'a', name: 'Bean There', rating: 4.6, address: '1 Main St, Davis, CA' },
  { id: 'b', name: 'Cafe 21', rating: null, address: '21 Oak Ave' },
];

const reply = (items: unknown) => JSON.stringify(items);

describe('parseReasons', () => {
  it('keeps a reason that only uses the given facts', () => {
    expect(
      parseReasons(
        reply([{ id: 'a', reason: 'Rated 4.6, a well liked spot in Davis.' }]),
        places,
      ),
    ).toEqual([{ id: 'a', reason: 'Rated 4.6, a well liked spot in Davis.' }]);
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
        reply([{ id: 'a', reason: 'Rated 4.9 by locals in town.' }]),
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

  it('drops a rating claim for a place with no rating', () => {
    expect(
      parseReasons(
        reply([{ id: 'b', reason: 'A top rated stop with a 4.5 rating.' }]),
        places,
      ),
    ).toEqual([]);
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
