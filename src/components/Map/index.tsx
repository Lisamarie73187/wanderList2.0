'use client';

import 'mapbox-gl/dist/mapbox-gl.css';
import type { MapArea } from '../../types/mapArea.ts';
import type { DayRoute } from '../../types/dayRoute.ts';
import type { MapPin } from '../../types/mapPin.ts';
import type { PreviewPin } from '../../types/previewPin.ts';
import { ErrorMessage } from '../ui/index.ts';
import {
  NO_PINS,
  NO_PREVIEW_PINS,
  NO_ROUTES,
  PREVIEW_POPUP_OFFSET,
} from './constants.ts';
import './Map.css';
import { useMap } from './useMap.ts';
import { useMapArea } from './useMapArea.ts';
import { useMapPins } from './useMapPins.ts';
import { usePinPopup } from './usePinPopup.ts';
import { usePreviewPins } from './usePreviewPins.ts';
import { useRouteLines } from './useRouteLines.ts';

interface MapProps {
  pins?: MapPin[];
  routes?: DayRoute[];
  selectedPlaceId?: string | null;
  onSelectPin?: (id: string) => void;
  onAreaChange?: (area: MapArea) => void;
  previewPins?: PreviewPin[];
  selectedPreviewId?: string | null;
  onSelectPreview?: (id: string) => void;
}

const ignoreSelection = () => undefined;
const ignoreArea = () => undefined;

export const Map = ({
  pins = NO_PINS,
  routes = NO_ROUTES,
  selectedPlaceId = null,
  onSelectPin = ignoreSelection,
  onAreaChange = ignoreArea,
  previewPins = NO_PREVIEW_PINS,
  selectedPreviewId = null,
  onSelectPreview = ignoreSelection,
}: MapProps) => {
  const { containerRef, mapRef, hasError } = useMap();
  useMapPins({ mapRef, pins, selectedPlaceId, onSelectPin });
  usePinPopup({ mapRef, pins, selectedPlaceId });
  usePreviewPins({
    mapRef,
    pins: previewPins,
    selectedId: selectedPreviewId,
    onSelect: onSelectPreview,
  });
  usePinPopup({
    mapRef,
    pins: previewPins,
    selectedPlaceId: selectedPreviewId,
    offset: PREVIEW_POPUP_OFFSET,
  });
  useRouteLines({ mapRef, routes });
  useMapArea({ mapRef, onAreaChange });

  if (hasError) {
    return (
      <div className="map-message">
        <ErrorMessage type="error" message="The map couldn’t be loaded." />
      </div>
    );
  }

  return <div ref={containerRef} className="map" />;
};
