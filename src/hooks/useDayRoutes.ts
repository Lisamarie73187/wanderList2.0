import { useQueries, type UseQueryResult } from '@tanstack/react-query';
import { useCallback, useMemo } from 'react';
import { getRouteGeometry } from '../services/routes.ts';
import type { DayRoute, LngLat } from '../types/dayRoute.ts';
import { getRouteLines } from '../utils/getRouteLines.ts';
import { getRouteSegments } from '../utils/getRouteSegments.ts';
import type { DayGroup } from '../utils/groupPlacesByDay.ts';
import { queryKeys } from './queryKeys.ts';

interface DayRoutes {
  routes: DayRoute[];
  hasFallback: boolean;
}

const NOT_READY: DayRoutes = { routes: [], hasFallback: false };

export const useDayRoutes = (days: DayGroup[], isEnabled: boolean) => {
  const lines = useMemo(() => getRouteLines(days), [days]);
  const lineSegments = useMemo(
    () => lines.map((line) => getRouteSegments(line.coordinates)),
    [lines],
  );

  const combine = useCallback(
    (results: UseQueryResult<LngLat[]>[]): DayRoutes => {
      const isReady = results.every(
        ({ isSuccess, isError }) => isSuccess || isError,
      );

      if (!isEnabled || !isReady) {
        return NOT_READY;
      }

      let offset = 0;
      const routes = lines.map((line, lineIndex): DayRoute => {
        const segments = lineSegments[lineIndex];
        const parts = segments.map(({ coordinates }, index) => {
          const { data } = results[offset + index];

          return data ?? coordinates.map(({ lng, lat }): LngLat => [lng, lat]);
        });

        offset += segments.length;

        return {
          day: line.day,
          colorIndex: line.colorIndex,
          coordinates: parts.flat(),
        };
      });

      return { routes, hasFallback: results.some(({ isError }) => isError) };
    },
    [lines, lineSegments, isEnabled],
  );

  return useQueries({
    queries: lineSegments.flat().map(({ coordinates }) => ({
      queryKey: queryKeys.route(
        coordinates.map(({ lng, lat }) => `${lng},${lat}`).join(';'),
      ),
      queryFn: () => getRouteGeometry(coordinates),
      enabled: isEnabled,
      staleTime: Infinity,
    })),
    combine,
  });
};
