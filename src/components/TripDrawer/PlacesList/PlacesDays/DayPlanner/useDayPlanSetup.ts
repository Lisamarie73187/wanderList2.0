import { useState } from 'react';
import type { Place } from '../../../../../types/place.ts';
import { isLodging } from '../../../../../utils/isLodging.ts';

const MIN_MOVABLE_STOPS = 2;

export interface DayPlanSetupRow {
  id: string;
  number: number;
  name: string;
  isFixed: boolean;
}

export const useDayPlanSetup = (places: Place[], day: number) => {
  const [fixedIds, setFixedIds] = useState<string[] | null>(null);
  const dayPlaces = places
    .filter((place) => place.day === day)
    .toSorted((first, second) => first.order_index - second.order_index);
  const dayIds = dayPlaces.map(({ id }) => id);
  const chosenIds = (fixedIds ?? []).filter((id) => dayIds.includes(id));

  const open = () =>
    setFixedIds(
      dayPlaces
        .filter(({ category }) => isLodging(category))
        .map(({ id }) => id),
    );

  const close = () => setFixedIds(null);

  const toggle = (id: string) =>
    setFixedIds((current) =>
      (current ?? []).includes(id)
        ? (current ?? []).filter((fixedId) => fixedId !== id)
        : [...(current ?? []), id],
    );

  return {
    isOpen: fixedIds !== null,
    fixedIds: chosenIds,
    canRun: dayIds.length - chosenIds.length >= MIN_MOVABLE_STOPS,
    rows: dayPlaces.map(({ id, name }, index): DayPlanSetupRow => ({
      id,
      number: index + 1,
      name,
      isFixed: chosenIds.includes(id),
    })),
    open,
    close,
    toggle,
  };
};
