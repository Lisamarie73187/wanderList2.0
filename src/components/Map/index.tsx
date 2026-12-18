'use client';

import 'mapbox-gl/dist/mapbox-gl.css';
import type { DayRoute } from '../../types/dayRoute.ts';
import type { MapPin } from '../../types/mapPin.ts';
import { ErrorMessage } from '../ui/index.ts';
import { NO_PINS, NO_ROUTES } from './constants.ts';
import './Map.css';
import { useMap } from './useMap.ts';
import { useMapPins } from './useMapPins.ts';
import { usePinPopup } from './usePinPopup.ts';
import { useRouteLines } from './useRouteLines.ts';

interface MapProps {
  pins?: MapPin[];
  routes?: DayRoute[];
  selectedPlaceId?: string | null;
  onSelectPin?: (id: string) => void;
}

const ignoreSelection = () => undefined;

export const Map = ({
  pins = NO_PINS,
  routes = NO_ROUTES,
  selectedPlaceId = null,
  onSelectPin = ignoreSelection,
}: MapProps) => {
  const { containerRef, mapRef, hasError } = useMap();
  useMapPins({ mapRef, pins, selectedPlaceId, onSelectPin });
  usePinPopup({ mapRef, pins, selectedPlaceId });
  useRouteLines({ mapRef, routes });

  if (hasError) {
    return (
      <div className="map-message">
        <ErrorMessage type="error" message="The map couldn’t be loaded." />
      </div>
    );
  }

  return <div ref={containerRef} className="map" />;
};
