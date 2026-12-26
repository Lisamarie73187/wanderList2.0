import { useMemo } from 'react';
import { useDisclosure } from '../../hooks/useDisclosure.ts';
import type { ExploreResult } from '../../types/exploreResult.ts';
import type { MapArea } from '../../types/mapArea.ts';
import type { PreviewPin } from '../../types/previewPin.ts';
import { NO_PREVIEW_PINS } from '../Map/constants.ts';
import { useAiSuggestions } from './useAiSuggestions.ts';
import { useExplorePlaces } from './useExplorePlaces.ts';
import { useSearchHere } from './useSearchHere.ts';

const toPreviewPin = (place: ExploreResult): PreviewPin => ({
  id: place.googlePlaceId,
  name: place.name,
  lng: place.lng,
  lat: place.lat,
});

export const useExploreMap = (area: MapArea | null) => {
  const panel = useDisclosure();
  const suggestions = useAiSuggestions(area);
  const explore = useExplorePlaces(area);
  const searchHere = useSearchHere(suggestions, explore);

  const closePanel = () => {
    panel.close();
    explore.clearSelection();
  };

  if (panel.isOpen && !suggestions.canSearch) {
    closePanel();
  }

  const openPanel = () => {
    panel.open();
    suggestions.search();
    explore.refreshIfMoved();
  };

  const arePinsShown =
    panel.isOpen && suggestions.canSearch && explore.status === 'ready';
  const { places } = explore;

  const previewPins = useMemo(
    () => (arePinsShown ? places.map(toPreviewPin) : NO_PREVIEW_PINS),
    [arePinsShown, places],
  );

  return {
    panel: { ...panel, open: openPanel, close: closePanel },
    suggestions,
    explore,
    searchHere,
    previewPins,
    selectedPreviewId: explore.selectedId,
    selectPreview: explore.select,
  };
};

export type ExploreMap = ReturnType<typeof useExploreMap>;
