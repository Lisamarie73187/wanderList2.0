import { describe, expect, it } from 'vitest';
import { parseSuggestionCategories } from './parseSuggestionCategories.ts';

const item = (label: string, query = 'things to do') => ({ label, query });
const reply = (items: unknown[]) => JSON.stringify(items);

describe('parseSuggestionCategories', () => {
  it('reads a plain JSON array', () => {
    const result = parseSuggestionCategories(
      reply([
        item('Hikes', 'scenic hiking trails'),
        item('Camping'),
        item('Wildlife'),
      ]),
    );

    expect(result).toEqual([
      { label: 'Hikes', query: 'scenic hiking trails' },
      { label: 'Camping', query: 'things to do' },
      { label: 'Wildlife', query: 'things to do' },
    ]);
  });

  it('reads an array wrapped in a code fence or extra words', () => {
    const text = `Here you go:\n\`\`\`json\n${reply([item('A'), item('B'), item('C')])}\n\`\`\``;

    expect(parseSuggestionCategories(text)).toHaveLength(3);
  });

  it('keeps at most 4 categories', () => {
    const items = ['A', 'B', 'C', 'D', 'E'].map((label) => item(label));

    expect(parseSuggestionCategories(reply(items))).toHaveLength(4);
  });

  it('trims text and drops entries that are the wrong shape', () => {
    const result = parseSuggestionCategories(
      reply([
        item('  Hikes  ', '  trails '),
        item('Camping'),
        item('Wildlife'),
        { label: 'No query' },
        { label: 42, query: 'x' },
        'nope',
        null,
      ]),
    );

    expect(result[0]).toEqual({ label: 'Hikes', query: 'trails' });
    expect(result).toHaveLength(3);
  });

  it('drops duplicate labels, ignoring case', () => {
    const result = parseSuggestionCategories(
      reply([item('Hikes'), item('hikes'), item('Camping'), item('Wildlife')]),
    );

    expect(result.map((category) => category.label)).toEqual([
      'Hikes',
      'Camping',
      'Wildlife',
    ]);
  });

  it('drops labels and queries that are too long', () => {
    const result = parseSuggestionCategories(
      reply([
        item('x'.repeat(41)),
        item('A', 'q'.repeat(81)),
        item('B'),
        item('C'),
        item('D'),
      ]),
    );

    expect(result.map((category) => category.label)).toEqual(['B', 'C', 'D']);
  });

  it('throws when fewer than 3 valid categories remain', () => {
    expect(() =>
      parseSuggestionCategories(reply([item('A'), item('B')])),
    ).toThrow();
  });

  it('throws when there is no array or the JSON is broken', () => {
    expect(() => parseSuggestionCategories('Sorry, I cannot help.')).toThrow();
    expect(() => parseSuggestionCategories('[{"label": "A",')).toThrow();
    expect(() => parseSuggestionCategories('{"label": "A"}')).toThrow();
  });
});
