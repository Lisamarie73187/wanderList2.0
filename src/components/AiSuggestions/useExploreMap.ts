import { useMemo } from 'react';
import { useDisclosure } from '../../hooks/useDisclosure.ts';
import type { ExploreResult } from '../../types/exploreResult.ts';
import type { MapArea } from '../../types/mapArea.ts';
import type { PreviewPin } from '../../types/previewPin.ts';
import { getPlaceCategory } from '../../utils/getPlaceCategory.ts';
import { NO_PREVIEW_PINS } from '../Map/constants.ts';
import { useAiSuggestions } from './useAiSuggestions.ts';
import { useExplorePlaces } from './useExplorePlaces.ts';
import { useSearchHere } from './useSearchHere.ts';

const toPreviewPin = (place: ExploreResult): PreviewPin => ({
  id: place.googlePlaceId,
  name: place.name,
  category: getPlaceCategory(place.primaryType),
  lng: place.lng,
  lat: place.lat,
});

export const useExploreMap = (area: MapArea | null) => {
  const panel = useDisclosure(true);
  const suggestions = useAiSuggestions(area);
  const explore = useExplorePlaces(area);
  const searchHere = useSearchHere(explore, suggestions);

  const closePanel = () => {
    panel.close();
    explore.clearSelection();
  };

  const arePinsShown =
    panel.isOpen && suggestions.canSearch && explore.status === 'ready';
  const { places } = explore;

  const previewPins = useMemo(
    () => (arePinsShown ? places.map(toPreviewPin) : NO_PREVIEW_PINS),
    [arePinsShown, places],
  );

  return {
    panel: { ...panel, close: closePanel },
    suggestions,
    explore,
    searchHere,
    previewPins,
    selectedPreviewId: explore.selectedId,
    selectPreview: explore.select,
  };
};

export type ExploreMap = ReturnType<typeof useExploreMap>;
