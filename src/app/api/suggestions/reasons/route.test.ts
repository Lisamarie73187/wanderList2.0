import { beforeEach, describe, expect, it, vi } from 'vitest';
import { generatePlaceReasons } from '../../../../services/aiReasons.ts';
import { guardAi } from '../../_lib/guard.ts';
import { POST } from './route.ts';

vi.mock('../../_lib/guard.ts', () => ({ guardAi: vi.fn() }));
vi.mock('../../../../services/aiReasons.ts', () => ({
  generatePlaceReasons: vi.fn(),
}));

const place = {
  id: 'a',
  name: 'Bean There',
  placeType: 'Coffee shop',
  summary: null,
  address: '1 Main St',
};
const reasons = [
  { id: 'a', reason: 'Coffee shop on Main St with a local feel.' },
];

const post = (body: unknown) =>
  POST(
    new Request('http://localhost/api/suggestions/reasons', {
      method: 'POST',
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );

describe('POST /api/suggestions/reasons', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(guardAi).mockResolvedValue(null);
    vi.mocked(generatePlaceReasons).mockResolvedValue(reasons);
  });

  it('charges the reasons against the AI allowance', async () => {
    await post({ category: 'Coffee', places: [place] });

    expect(guardAi).toHaveBeenCalledWith(expect.any(Request), 'reasons');
  });

  it('returns reasons for the places', async () => {
    const response = await post({ category: 'Coffee', places: [place] });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ reasons });
    expect(generatePlaceReasons).toHaveBeenCalledWith({
      category: 'Coffee',
      places: [place],
    });
  });

  it('stops at the guard without calling the model', async () => {
    vi.mocked(guardAi).mockResolvedValue(new Response(null, { status: 429 }));

    const response = await post({ category: 'Coffee', places: [place] });

    expect(response.status).toBe(429);
    expect(generatePlaceReasons).not.toHaveBeenCalled();
  });

  it('rejects a bad request without calling the model', async () => {
    expect((await post({ category: 'Coffee', places: [] })).status).toBe(400);
    expect((await post('not json')).status).toBe(400);
    expect(generatePlaceReasons).not.toHaveBeenCalled();
  });

  it('answers 502 when the model call fails', async () => {
    vi.mocked(generatePlaceReasons).mockRejectedValue(new Error('down'));

    const response = await post({ category: 'Coffee', places: [place] });

    expect(response.status).toBe(502);
  });
});
