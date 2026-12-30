import type { ExploreResult } from '../../types/exploreResult.ts';
import type { MapArea } from '../../types/mapArea.ts';
import type { PlaceReason } from '../../types/placeFacts.ts';
import type { CategoryTile } from '../../types/suggestionCategory.ts';

const CATEGORIES_DELAY_MS = 1500;
const PLACES_DELAY_MS = 1000;
const REASONS_DELAY_MS = 3000;
const MOCK_REVIEW_COUNT = 320;

interface MockPlace {
  id: string;
  name: string;
  primaryType: string | null;
  placeType: string | null;
  rating: number | null;
  reason: string | null;
  northFraction: number;
  eastFraction: number;
}

const MOCK_CATEGORIES: CategoryTile[] = [
  { label: 'Farm-to-table dining', query: 'farm to table', photoSrc: null },
  { label: 'Wine tasting trails', query: 'wine tasting', photoSrc: null },
  { label: 'River and lake recreation', query: 'lakes', photoSrc: null },
  { label: 'Historic Gold Rush sites', query: 'gold rush', photoSrc: null },
];

const MOCK_PLACES: MockPlace[] = [
  {
    id: 'mock-1',
    name: 'Capitol Park',
    primaryType: 'park',
    placeType: 'Park',
    rating: 4.7,
    reason: 'Shaded park around the State Capitol with rose gardens.',
    northFraction: 0.5,
    eastFraction: 0.45,
  },
  {
    id: 'mock-2',
    name: 'Crocker Art Museum',
    primaryType: 'museum',
    placeType: 'Art museum',
    rating: 4.7,
    reason: 'Art museum on O St in a historic mansion with a modern wing.',
    northFraction: 0.55,
    eastFraction: 0.55,
  },
  {
    id: 'mock-3',
    name: 'Temple Coffee',
    primaryType: 'coffee_shop',
    placeType: 'Coffee shop',
    rating: 4.6,
    reason: 'Coffee roaster and cafe on 28th St in Midtown.',
    northFraction: 0.4,
    eastFraction: 0.6,
  },
  {
    id: 'mock-4',
    name: 'Revolution Wines',
    primaryType: 'winery',
    placeType: 'Winery',
    rating: 4.6,
    reason: null,
    northFraction: 0.35,
    eastFraction: 0.5,
  },
  {
    id: 'mock-5',
    name: 'Rubicon Brewing Company',
    primaryType: 'brewery',
    placeType: 'Brewery',
    rating: 4.5,
    reason: 'Brewpub on 21st St pouring house-made beers.',
    northFraction: 0.6,
    eastFraction: 0.35,
  },
  {
    id: 'mock-6',
    name: 'American River Trail',
    primaryType: 'hiking_area',
    placeType: 'Hiking area',
    rating: 4.8,
    reason: 'Paved riverside trail that runs along the American River.',
    northFraction: 0.7,
    eastFraction: 0.5,
  },
  {
    id: 'mock-7',
    name: 'Hotel Sofia',
    primaryType: 'hotel',
    placeType: 'Hotel',
    rating: 4.3,
    reason: 'Hotel in a restored building on 10th St.',
    northFraction: 0.3,
    eastFraction: 0.4,
  },
  {
    id: 'mock-8',
    name: 'Old Sacramento Waterfront',
    primaryType: 'tourist_attraction',
    placeType: 'Tourist attraction',
    rating: 4.6,
    reason: 'Historic district on the Sacramento River with wooden boardwalks.',
    northFraction: 0.45,
    eastFraction: 0.3,
  },
  {
    id: 'mock-9',
    name: 'The Waterboy',
    primaryType: null,
    placeType: null,
    rating: null,
    reason: null,
    northFraction: 0.25,
    eastFraction: 0.55,
  },
  {
    id: 'mock-10',
    name: 'Sellands Neighborhood Cafe & Market With A Very Long Name',
    primaryType: 'restaurant',
    placeType: 'Restaurant',
    rating: 4.5,
    reason: 'Local cafe on H St with inventive takes on classic bites.',
    northFraction: 0.65,
    eastFraction: 0.65,
  },
];

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const toResult = (place: MockPlace, area: MapArea): ExploreResult => ({
  googlePlaceId: place.id,
  name: place.name,
  address: '123 Main St, Sacramento, CA',
  rating: place.rating,
  reviewCount: MOCK_REVIEW_COUNT,
  website: null,
  primaryType: place.primaryType,
  placeType: place.placeType,
  summary: null,
  lat: area.south + (area.north - area.south) * place.northFraction,
  lng: area.west + (area.east - area.west) * place.eastFraction,
  photoSrc: null,
});

export const getMockCategories = async (): Promise<CategoryTile[]> => {
  await wait(CATEGORIES_DELAY_MS);

  return MOCK_CATEGORIES;
};

export const getMockPlaces = async (
  area: MapArea,
): Promise<ExploreResult[]> => {
  await wait(PLACES_DELAY_MS);

  return MOCK_PLACES.map((place) => toResult(place, area));
};

export const getMockReasons = async (): Promise<PlaceReason[]> => {
  await wait(REASONS_DELAY_MS);

  return MOCK_PLACES.flatMap(({ id, reason }) =>
    reason ? [{ id, reason }] : [],
  );
};
