import type {
  PlanSuggestion,
  SuggestionGroup,
  SuggestionRow,
} from '../types/dayPlan.ts';
import { getGooglePhotoSrc } from './getGooglePhotoSrc.ts';
import { toWebLink } from './toWebLink.ts';

const toRow = (
  { place, reason }: PlanSuggestion,
  chosenIds: string[],
): SuggestionRow => ({
  id: place.googlePlaceId,
  name: place.name,
  placeType: place.placeType,
  rating: place.rating,
  reviewCount: place.reviewCount,
  reason,
  photoSrc: getGooglePhotoSrc(place.googlePlaceId),
  website: toWebLink(place.website),
  isChosen: chosenIds.includes(place.googlePlaceId),
});

export const buildSuggestionGroups = (
  suggestions: PlanSuggestion[],
  chosenIds: string[],
): SuggestionGroup[] => {
  const gaps = [...new Set(suggestions.map(({ gap }) => gap))];

  return gaps.map((gap) => ({
    gap,
    rows: suggestions
      .filter((suggestion) => suggestion.gap === gap)
      .map((suggestion) => toRow(suggestion, chosenIds)),
  }));
};
