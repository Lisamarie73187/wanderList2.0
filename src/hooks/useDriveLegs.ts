import { useEffect, useState } from 'react';
import { getDriveLegs } from '../services/directions.ts';
import type { DriveLeg } from '../types/driveLeg.ts';
import type { DayGroup } from '../utils/groupPlacesByDay.ts';

export const useDriveLegs = (days: DayGroup[]) => {
  const [legsByDay, setLegsByDay] = useState<
    Record<number, (DriveLeg | null)[]>
  >({});
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isCurrent = true;

    Promise.allSettled(days.map(({ places }) => getDriveLegs(places))).then(
      (results) => {
        if (!isCurrent) {
          return;
        }

        const loadedLegs = days.flatMap(({ day }, index) => {
          const result = results[index];

          return result.status === 'fulfilled' ? [[day, result.value]] : [];
        });

        setLegsByDay(Object.fromEntries(loadedLegs));
        setHasError(results.some(({ status }) => status === 'rejected'));
      },
    );

    return () => {
      isCurrent = false;
    };
  }, [days]);

  return { legsByDay, hasError };
};
