import type { PlaceSuggestion } from '../../types/placeSuggestion.ts';

export interface PickedPlace {
  suggestion: PlaceSuggestion;
  sessionToken: string;
}
