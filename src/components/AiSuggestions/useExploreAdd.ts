import { useAddPlace } from '../AddPlace/useAddPlace.ts';
import { IS_MOCK_EXPLORE } from '../../services/mocks/isMockExplore.ts';
import { useTripPlaces } from '../../hooks/useTripPlaces.ts';
import type { ExploreResult } from '../../types/exploreResult.ts';

export const useExploreAdd = () => {
  const addPlace = useAddPlace();
  const { days } = useTripPlaces();

  const addedIds = new Set(
    days.flatMap(({ places }) =>
      places.flatMap(({ google_place_id: id }) => (id ? [id] : [])),
    ),
  );

  const pick = (place: ExploreResult) => {
    if (IS_MOCK_EXPLORE) {
      return;
    }

    addPlace.handlePick(
      {
        googlePlaceId: place.googlePlaceId,
        name: place.name,
        address: place.address,
      },
      crypto.randomUUID(),
    );
  };

  return { ...addPlace, addedIds, pick };
};
