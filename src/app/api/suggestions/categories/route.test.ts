import { beforeEach, describe, expect, it, vi } from 'vitest';
import { generateSuggestionCategories } from '../../../../services/aiCategories.ts';
import { getAreaName } from '../../../../services/areaName.ts';
import { attachTopPlaces } from '../../../../services/categoryPlaces.ts';
import { guardAi } from '../../_lib/guard.ts';
import { POST } from './route.ts';

vi.mock('../../_lib/guard.ts', () => ({ guardAi: vi.fn() }));
vi.mock('../../../../services/categoryPlaces.ts', () => ({
  attachTopPlaces: vi.fn(),
}));
vi.mock('../../../../services/areaName.ts', () => ({ getAreaName: vi.fn() }));
vi.mock('../../../../services/aiCategories.ts', async (importOriginal) => ({
  ...(await importOriginal<
    typeof import('../../../../services/aiCategories.ts')
  >()),
  generateSuggestionCategories: vi.fn(),
}));

const SAN_DIEGO = { north: 32.85, south: 32.6, east: -117.0, west: -117.3 };
const categories = [{ label: 'Beaches', query: 'beaches' }];
const withPlaces = [{ ...categories[0], topPlaceId: 'place-1' }];

const post = (body: unknown) =>
  POST(
    new Request('http://localhost/api/suggestions/categories', {
      method: 'POST',
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );

describe('POST /api/suggestions/categories', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(guardAi).mockResolvedValue(null);
    vi.mocked(getAreaName).mockResolvedValue('San Diego, California');
    vi.mocked(generateSuggestionCategories).mockResolvedValue(categories);
    vi.mocked(attachTopPlaces).mockResolvedValue(withPlaces);
  });

  it('charges the categories against the AI allowance', async () => {
    await post(SAN_DIEGO);

    expect(guardAi).toHaveBeenCalledWith(expect.any(Request), 'categories');
  });

  it('returns categories for the map area, using the area’s name', async () => {
    const response = await post(SAN_DIEGO);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ categories: withPlaces });
    expect(attachTopPlaces).toHaveBeenCalledWith(categories, SAN_DIEGO);
    expect(getAreaName).toHaveBeenCalledWith({
      lat: expect.closeTo(32.725, 3),
      lng: expect.closeTo(-117.15, 3),
    });
    expect(generateSuggestionCategories).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'San Diego, California',
        widthMiles: expect.any(Number),
        heightMiles: expect.any(Number),
      }),
    );
  });

  it('still works when the area has no name', async () => {
    vi.mocked(getAreaName).mockResolvedValue(null);

    const response = await post(SAN_DIEGO);

    expect(response.status).toBe(200);
    expect(generateSuggestionCategories).toHaveBeenCalledWith(
      expect.objectContaining({ name: null }),
    );
  });

  it('stops at the guard without looking anything up', async () => {
    vi.mocked(guardAi).mockResolvedValue(new Response(null, { status: 429 }));

    const response = await post(SAN_DIEGO);

    expect(response.status).toBe(429);
    expect(getAreaName).not.toHaveBeenCalled();
    expect(generateSuggestionCategories).not.toHaveBeenCalled();
  });

  it('rejects bad, missing or too-large areas', async () => {
    expect((await post({})).status).toBe(400);
    expect((await post('not json')).status).toBe(400);
    expect((await post({ ...SAN_DIEGO, north: 'x' })).status).toBe(400);
    expect((await post({ ...SAN_DIEGO, north: 10, south: 20 })).status).toBe(
      400,
    );
    expect(
      (await post({ north: 60, south: 10, east: 10, west: -40 })).status,
    ).toBe(400);
    expect(generateSuggestionCategories).not.toHaveBeenCalled();
  });

  it('returns 502 when the name lookup fails', async () => {
    vi.mocked(getAreaName).mockRejectedValue(new Error('down'));

    expect((await post(SAN_DIEGO)).status).toBe(502);
    expect(generateSuggestionCategories).not.toHaveBeenCalled();
  });

  it('returns 502 when the AI fails', async () => {
    vi.mocked(generateSuggestionCategories).mockRejectedValue(
      new Error('overloaded'),
    );

    expect((await post(SAN_DIEGO)).status).toBe(502);
  });

  it('returns 500 when the AI key is not set', async () => {
    const { AiError } = await import('../../../../services/aiCategories.ts');
    vi.mocked(generateSuggestionCategories).mockRejectedValue(
      new AiError('missing', 'config'),
    );

    expect((await post(SAN_DIEGO)).status).toBe(500);
  });
});
