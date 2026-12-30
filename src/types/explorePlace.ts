export interface ExplorePlace {
  googlePlaceId: string;
  name: string;
  address: string;
  rating: number | null;
  reviewCount: number | null;
  website: string | null;
  primaryType: string | null;
  placeType: string | null;
  summary: string | null;
  lat: number;
  lng: number;
}
