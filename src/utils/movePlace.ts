import type { PlaceMove } from '../types/placeMove.ts';
import type { Place } from '../types/place.ts';

const sortByOrder = (places: Place[]): Place[] =>
  places.toSorted((first, second) => first.order_index - second.order_index);

const withOrderIndexes = (places: Place[]): Place[] =>
  places.map((place, index) => ({ ...place, order_index: index }));

export const movePlace = (
  places: Place[],
  { placeId, toDay, toIndex }: PlaceMove,
): Place[] => {
  const movedPlace = places.find((place) => place.id === placeId);

  if (!movedPlace) {
    return places;
  }

  const fromDay = movedPlace.day;
  const sourcePlaces = sortByOrder(
    places.filter((place) => place.day === fromDay && place.id !== placeId),
  );
  const targetPlaces =
    toDay === fromDay
      ? sourcePlaces
      : sortByOrder(places.filter((place) => place.day === toDay));
  const insertIndex = Math.min(Math.max(toIndex, 0), targetPlaces.length);
  const newTargetPlaces = targetPlaces.toSpliced(insertIndex, 0, {
    ...movedPlace,
    day: toDay,
  });
  const repositioned = new Map(
    [
      ...(toDay === fromDay ? [] : withOrderIndexes(sourcePlaces)),
      ...withOrderIndexes(newTargetPlaces),
    ].map((place) => [place.id, place]),
  );

  return places.map((place) => repositioned.get(place.id) ?? place);
};
