import type { Map as MapboxMap } from 'mapbox-gl';
import { useEffect, type RefObject } from 'react';
import type { MapArea } from '../../types/mapArea.ts';
import { getBoundsArea } from '../../utils/getBoundsArea.ts';

interface UseMapAreaOptions {
  mapRef: RefObject<MapboxMap | null>;
  onAreaChange: (area: MapArea) => void;
}

export const useMapArea = ({ mapRef, onAreaChange }: UseMapAreaOptions) => {
  useEffect(() => {
    const map = mapRef.current;

    if (!map) {
      return;
    }

    const reportArea = () => onAreaChange(getBoundsArea(map.getBounds()));

    map.on('load', reportArea);
    map.on('moveend', reportArea);

    return () => {
      map.off('load', reportArea);
      map.off('moveend', reportArea);
    };
  }, [mapRef, onAreaChange]);
};
