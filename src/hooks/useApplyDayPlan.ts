import { useMutation } from '@tanstack/react-query';
import { fetchPlaceDetails } from '../services/placeDetails.ts';
import { createPlace, updatePlacePositions } from '../services/places.ts';
import type { DayPlanApplication } from '../types/dayPlanAddition.ts';
import type { Place } from '../types/place.ts';
import { applyDayOrder } from '../utils/applyDayOrder.ts';
import { getChangedPlaces } from '../utils/getChangedPlaces.ts';
import { getNextOrderIndex } from '../utils/getNextOrderIndex.ts';
import { insertAfterIds } from '../utils/insertAfterIds.ts';

export const useApplyDayPlan = (
  tripId: string,
  places: Place[],
  setPlaces: (places: Place[]) => void,
) => {
  const createAdditions = async ({
    day,
    additions,
  }: DayPlanApplication): Promise<Place[]> => {
    const firstIndex = getNextOrderIndex(places, day);
    const created: Place[] = [];

    try {
      for (const [index, { place }] of additions.entries()) {
        const details = await fetchPlaceDetails(
          place.googlePlaceId,
          crypto.randomUUID(),
        );

        created.push(
          await createPlace({
            tripId,
            details,
            day,
            orderIndex: firstIndex + index,
          }),
        );
      }
    } finally {
      setPlaces([...places, ...created]);
    }

    return created;
  };

  const mutation = useMutation({
    mutationFn: async (application: DayPlanApplication) => {
      const created = await createAdditions(application);
      const withAdditions = [...places, ...created];
      const orderedIds = insertAfterIds(
        application.orderedIds,
        created.map(({ id }, index) => ({
          id,
          afterId: application.additions[index].afterId,
        })),
      );
      const reordered = applyDayOrder(
        withAdditions,
        application.day,
        orderedIds,
      );

      await updatePlacePositions(getChangedPlaces(withAdditions, reordered));
      setPlaces(reordered);
    },
  });

  const applyDayPlan = (application: DayPlanApplication): Promise<boolean> =>
    mutation
      .mutateAsync(application)
      .then(() => true)
      .catch(() => false);

  return { applyDayPlan, isApplyingPlan: mutation.isPending };
};
