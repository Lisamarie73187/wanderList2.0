export interface PlaceFacts {
  id: string;
  name: string;
  placeType: string | null;
  summary: string | null;
  address: string;
}

export interface PlaceReason {
  id: string;
  reason: string;
}

export interface ReasonsRequest {
  category: string;
  places: PlaceFacts[];
}
