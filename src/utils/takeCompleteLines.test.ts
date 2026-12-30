import { describe, expect, it } from 'vitest';
import { takeCompleteLines } from './takeCompleteLines.ts';

describe('takeCompleteLines', () => {
  it('returns every finished line and keeps the unfinished end', () => {
    expect(takeCompleteLines('{"a":1}\n{"b":2}\n{"c"')).toEqual({
      lines: ['{"a":1}', '{"b":2}'],
      rest: '{"c"',
    });
  });

  it('keeps everything when no line is finished yet', () => {
    expect(takeCompleteLines('{"a"')).toEqual({ lines: [], rest: '{"a"' });
  });

  it('skips blank lines', () => {
    expect(takeCompleteLines('{"a":1}\n\n')).toEqual({
      lines: ['{"a":1}'],
      rest: '',
    });
  });
});
