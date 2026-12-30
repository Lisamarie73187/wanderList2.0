import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  callTool,
  goodPlan,
  reply,
  request,
  submit,
} from '../test/dayPlanFixtures.ts';
import type { ExplorePlace } from '../types/explorePlace.ts';
import { MAX_SEARCHES } from './dayPlanToolHandlers.ts';
import { searchExplorePlaces } from './googleTextSearch.ts';
import { planDay } from './planDay.ts';

const { create } = vi.hoisted(() => ({ create: vi.fn() }));

vi.mock('@anthropic-ai/sdk', () => ({
  default: class {
    messages = { create };
  },
}));
vi.mock('./googleTextSearch.ts', () => ({ searchExplorePlaces: vi.fn() }));

const pizza: ExplorePlace = {
  googlePlaceId: 'g-pizza',
  name: 'Pizza Barn',
  address: '2 Main St',
  rating: 4.7,
  reviewCount: 1200,
  website: null,
  primaryType: 'restaurant',
  placeType: 'Restaurant',
  summary: 'Wood-fired pizza.',
  lat: 45.3,
  lng: -123,
};

const suggestionFor = (placeId: string) => ({
  ...goodPlan,
  suggestions: [
    {
      place_id: placeId,
      gap: 'Lunch after Bar Hill Trail',
      after_stop_id: 'a',
      reason: 'Wood-fired pizza near the trail.',
    },
  ],
});

const search = (id: string) =>
  callTool('search_places', { query: 'lunch' }, id);

const lastToolResults = () =>
  create.mock.calls.at(-1)?.[0].messages.at(-1).content;

describe('planDay with the search tool', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key');
    vi.mocked(searchExplorePlaces).mockResolvedValue([pizza]);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('returns a suggestion for a place the search found', async () => {
    create
      .mockResolvedValueOnce(reply(search('s1')))
      .mockResolvedValueOnce(submit(suggestionFor('g-pizza'), 't2'));

    const plan = await planDay(request);

    expect(plan.suggestions).toEqual([
      {
        place: pizza,
        gap: 'Lunch after Bar Hill Trail',
        afterStopId: 'a',
        reason: 'Wood-fired pizza near the trail.',
      },
    ]);
  });

  it('sends back a suggestion for a place no search returned', async () => {
    create
      .mockResolvedValueOnce(submit(suggestionFor('g-made-up'), 't1'))
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    expect((await planDay(request)).suggestions).toEqual([]);
    expect(lastToolResults()[0].is_error).toBe(true);
  });

  it(`stops searching Google after ${MAX_SEARCHES} searches`, async () => {
    create
      .mockResolvedValueOnce(
        reply(search('s1'), search('s2'), search('s3'), search('s4')),
      )
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    await planDay(request);

    expect(searchExplorePlaces).toHaveBeenCalledTimes(MAX_SEARCHES);
    expect(lastToolResults()[3]).toMatchObject({
      tool_use_id: 's4',
      is_error: true,
    });
  });
});
