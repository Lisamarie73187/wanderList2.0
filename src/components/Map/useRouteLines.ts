import type { GeoJSONSource, Map as MapboxMap } from 'mapbox-gl';
import { useEffect, type RefObject } from 'react';
import type { DayRoute } from '../../types/dayRoute.ts';
import { getDayColor } from '../../utils/getDayColor.ts';
import { getRouteFeatures } from '../../utils/getRouteFeatures.ts';
import {
  ROUTE_LAYER_ID,
  ROUTE_LINE_DASH,
  ROUTE_LINE_OPACITY,
  ROUTE_LINE_WIDTH,
  ROUTE_SOURCE_ID,
} from './constants.ts';

interface UseRouteLinesOptions {
  mapRef: RefObject<MapboxMap | null>;
  routes: DayRoute[];
}

export const useRouteLines = ({ mapRef, routes }: UseRouteLinesOptions) => {
  useEffect(() => {
    const map = mapRef.current;

    if (!map) {
      return;
    }

    const data = getRouteFeatures(routes, getDayColor);

    const drawRoutes = () => {
      const source = map.getSource<GeoJSONSource>(ROUTE_SOURCE_ID);

      if (source) {
        source.setData(data);
        return;
      }

      map.addSource(ROUTE_SOURCE_ID, { type: 'geojson', data });
      map.addLayer({
        id: ROUTE_LAYER_ID,
        type: 'line',
        source: ROUTE_SOURCE_ID,
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': ['get', 'color'],
          'line-width': ROUTE_LINE_WIDTH,
          'line-opacity': ROUTE_LINE_OPACITY,
          'line-dasharray': ROUTE_LINE_DASH,
        },
      });
    };

    if (map.isStyleLoaded()) {
      drawRoutes();
    } else {
      map.once('idle', drawRoutes);
    }

    return () => {
      map.off('idle', drawRoutes);
    };
  }, [mapRef, routes]);
};
