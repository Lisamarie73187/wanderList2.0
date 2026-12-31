import type { DayPlanStop } from '../types/dayPlan.ts';
import { getDayWindows } from './getDayWindows.ts';
import { isGroundedText } from './isGroundedText.ts';
import { removeTrueHours } from './removeTrueHours.ts';

export const isGroundedPlanReason = (
  reason: string,
  stops: DayPlanStop[],
  weekday: string | null,
): boolean => {
  const windows = stops.flatMap(
    ({ hours }) => getDayWindows(hours ?? '', weekday ?? '') ?? [],
  );
  const facts = stops.flatMap(({ name, address, placeType, summary }) => [
    name,
    address,
    placeType,
    summary,
  ]);

  return isGroundedText(
    removeTrueHours(reason, windows),
    facts,
    stops.map(({ name }) => name),
  );
};
