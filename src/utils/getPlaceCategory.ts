import type { PlaceCategory } from '../types/placeCategory.ts';

const RESTAURANT_SUFFIX = '_restaurant';

const CATEGORY_BY_TYPE: Record<string, PlaceCategory> = {
  hiking_area: 'hiking',
  campground: 'camping',
  camping_cabin: 'camping',
  rv_park: 'camping',
  tourist_attraction: 'sightseeing',
  historical_landmark: 'sightseeing',
  historical_place: 'sightseeing',
  monument: 'sightseeing',
  landmark: 'sightseeing',
  restaurant: 'restaurants',
  bakery: 'restaurants',
  sandwich_shop: 'restaurants',
  meal_takeaway: 'restaurants',
  cafe: 'coffee',
  coffee_shop: 'coffee',
  tea_house: 'coffee',
  winery: 'wineries',
  wine_bar: 'wineries',
  brewery: 'breweries',
  brewpub: 'breweries',
  museum: 'museums',
  art_gallery: 'museums',
  observation_deck: 'scenic',
  scenic_spot: 'scenic',
  beach: 'beaches',
  park: 'parks',
  national_park: 'parks',
  state_park: 'parks',
  city_park: 'parks',
  playground: 'parks',
  hotel: 'hotels',
  lodging: 'hotels',
  motel: 'hotels',
  resort_hotel: 'hotels',
  bed_and_breakfast: 'hotels',
  hostel: 'hotels',
  inn: 'hotels',
  shopping_mall: 'shopping',
  store: 'shopping',
  clothing_store: 'shopping',
  market: 'shopping',
  gift_shop: 'shopping',
};

export const getPlaceCategory = (primaryType: string | null): PlaceCategory => {
  if (primaryType === null) {
    return 'other';
  }

  if (primaryType.endsWith(RESTAURANT_SUFFIX)) {
    return 'restaurants';
  }

  return Object.hasOwn(CATEGORY_BY_TYPE, primaryType)
    ? CATEGORY_BY_TYPE[primaryType]
    : 'other';
};
