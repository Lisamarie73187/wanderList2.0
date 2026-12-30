import type { PlanSuggestion } from '../types/dayPlan.ts';
import type { DayPlanAddition } from '../types/dayPlanAddition.ts';

export const pickDayPlanAdditions = (
  suggestions: PlanSuggestion[],
  chosenIds: string[],
): DayPlanAddition[] =>
  suggestions
    .filter(({ place }) => chosenIds.includes(place.googlePlaceId))
    .map(({ place, afterStopId }) => ({ place, afterId: afterStopId }));
