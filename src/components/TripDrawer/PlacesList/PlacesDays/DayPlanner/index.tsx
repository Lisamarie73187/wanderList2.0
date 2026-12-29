import type { DayGroup } from '../../../../../utils/groupPlacesByDay.ts';
import { SecondaryButton } from '../../../../ui/index.ts';
import { PLAN_DAY_TEXT } from './constants.ts';
import { DayPlanError } from './DayPlanError/index.tsx';
import { DayPlanLoading } from './DayPlanLoading/index.tsx';
import { usePlanDay } from './usePlanDay.ts';
import './DayPlanner.css';

interface DayPlannerProps {
  day: DayGroup;
  startDate: string;
}

export const DayPlanner = ({ day, startDate }: DayPlannerProps) => {
  const { planDay, isPlanning, canPlan, failure } = usePlanDay(
    day.places,
    day.day,
    startDate,
  );

  return (
    <div className="day-planner">
      <SecondaryButton
        text={PLAN_DAY_TEXT}
        size="sm"
        onClick={planDay}
        disabled={!canPlan}
        isLoading={isPlanning}
      />
      {isPlanning && <DayPlanLoading />}
      {failure && <DayPlanError failure={failure} />}
    </div>
  );
};
