import { useEffect, useMemo, useState } from 'react';
import { getRouteGeometry } from '../services/routes.ts';
import type { DayRoute, LngLat } from '../types/dayRoute.ts';
import { getRouteLines, type RouteLine } from '../utils/getRouteLines.ts';
import { getRouteSegments } from '../utils/getRouteSegments.ts';
import type { DayGroup } from '../utils/groupPlacesByDay.ts';

interface SegmentPath {
  points: LngLat[];
  isFallback: boolean;
}

interface LoadedRoutes {
  lines: RouteLine[];
  routes: DayRoute[];
  hasFallback: boolean;
}

const NO_ROUTES: DayRoute[] = [];

const loadLine = async (line: RouteLine) => {
  const segments = await Promise.all(
    getRouteSegments(line.coordinates).map(
      async ({ coordinates }): Promise<SegmentPath> => {
        try {
          return {
            points: await getRouteGeometry(coordinates),
            isFallback: false,
          };
        } catch {
          return {
            points: coordinates.map(({ lng, lat }): LngLat => [lng, lat]),
            isFallback: true,
          };
        }
      },
    ),
  );

  return {
    route: {
      day: line.day,
      colorIndex: line.colorIndex,
      coordinates: segments.flatMap(({ points }) => points),
    },
    hasFallback: segments.some(({ isFallback }) => isFallback),
  };
};

export const useDayRoutes = (days: DayGroup[], isEnabled: boolean) => {
  const lines = useMemo(() => getRouteLines(days), [days]);
  const [loaded, setLoaded] = useState<LoadedRoutes | null>(null);

  useEffect(() => {
    if (!isEnabled) {
      return;
    }

    let isCurrent = true;

    Promise.all(lines.map(loadLine)).then((results) => {
      if (isCurrent) {
        setLoaded({
          lines,
          routes: results.map(({ route }) => route),
          hasFallback: results.some(({ hasFallback }) => hasFallback),
        });
      }
    });

    return () => {
      isCurrent = false;
    };
  }, [lines, isEnabled]);

  const isReady = isEnabled && loaded?.lines === lines;

  return {
    routes: isReady ? loaded.routes : NO_ROUTES,
    hasFallback: isReady && loaded.hasFallback,
  };
};
