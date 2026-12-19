import { useQueries } from '@tanstack/react-query';
import { getRouteSegmentLegs } from '../services/directions.ts';
import type { DriveLeg } from '../types/driveLeg.ts';
import { getRouteSegments } from '../utils/getRouteSegments.ts';
import type { DayGroup } from '../utils/groupPlacesByDay.ts';
import { splitLegsByDay } from '../utils/splitLegsByDay.ts';
import { queryKeys } from './queryKeys.ts';

export const useDriveLegs = (days: DayGroup[]) => {
  const places = days.flatMap(({ places: dayPlaces }) => dayPlaces);
  const segments = getRouteSegments(places);
  const results = useQueries({
    queries: segments.map(({ coordinates }) => ({
      queryKey: queryKeys.driveLegs(
        coordinates.map(({ lng, lat }) => `${lng},${lat}`).join(';'),
      ),
      queryFn: () => getRouteSegmentLegs(coordinates),
      staleTime: Infinity,
    })),
  });

  const legs: (DriveLeg | null)[] = Array.from(
    { length: Math.max(places.length - 1, 0) },
    () => null,
  );

  results.forEach(({ data }, index) => {
    data?.forEach((leg, offset) => {
      legs[segments[index].startIndex + offset] = leg;
    });
  });

  return {
    legsByDay: splitLegsByDay(days, legs),
    hasError: results.some(({ isError }) => isError),
  };
};
