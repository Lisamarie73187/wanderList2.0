export interface SuggestionCategory {
  label: string;
  query: string;
}

export interface CategoryWithPlace extends SuggestionCategory {
  topPlaceId: string | null;
}

export interface CategoryTile extends SuggestionCategory {
  photoSrc: string | null;
}
