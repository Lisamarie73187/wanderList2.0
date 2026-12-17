import { useEffect, useState } from 'react';
import { getRouteSegmentLegs } from '../services/directions.ts';
import type { DriveLeg } from '../types/driveLeg.ts';
import { getRouteSegments } from '../utils/getRouteSegments.ts';
import type { DayGroup } from '../utils/groupPlacesByDay.ts';
import { splitLegsByDay } from '../utils/splitLegsByDay.ts';

export const useDriveLegs = (days: DayGroup[]) => {
  const [legsByDay, setLegsByDay] = useState<
    Record<number, (DriveLeg | null)[]>
  >({});
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    const places = days.flatMap(({ places: dayPlaces }) => dayPlaces);
    const segments = getRouteSegments(places);

    Promise.allSettled(
      segments.map(({ coordinates }) => getRouteSegmentLegs(coordinates)),
    ).then((results) => {
      if (!isCurrent) {
        return;
      }

      const legs: (DriveLeg | null)[] = Array.from(
        { length: Math.max(places.length - 1, 0) },
        () => null,
      );

      results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
          result.value.forEach((leg, offset) => {
            legs[segments[index].startIndex + offset] = leg;
          });
        }
      });

      setLegsByDay(splitLegsByDay(days, legs));
      setHasError(results.some(({ status }) => status === 'rejected'));
    });

    return () => {
      isCurrent = false;
    };
  }, [days]);

  return { legsByDay, hasError };
};
