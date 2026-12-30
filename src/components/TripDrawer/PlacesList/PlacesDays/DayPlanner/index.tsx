import type { DayGroup } from '../../../../../utils/groupPlacesByDay.ts';
import { SecondaryButton } from '../../../../ui/index.ts';
import { PLAN_DAY_TEXT } from './constants.ts';
import { DayPlanError } from './DayPlanError/index.tsx';
import { DayPlanPreview } from './DayPlanPreview/index.tsx';
import { DayPlanLoading } from './DayPlanLoading/index.tsx';
import { usePlanDay } from './usePlanDay.ts';
import './DayPlanner.css';

interface DayPlannerProps {
  day: DayGroup;
  startDate: string;
}

export const DayPlanner = ({ day, startDate }: DayPlannerProps) => {
  const {
    planDay,
    plan,
    planRows,
    isPlanStale,
    isApplying,
    hasApplyError,
    isPlanning,
    canPlan,
    failure,
    dismiss,
    apply,
  } = usePlanDay(day.places, day.day, startDate);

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
      {plan && (
        <DayPlanPreview
          rows={planRows}
          reason={plan.reason}
          colorIndex={day.colorIndex}
          isStale={isPlanStale}
          isApplying={isApplying}
          hasApplyError={hasApplyError}
          onApply={apply}
          onDismiss={dismiss}
        />
      )}
    </div>
  );
};
