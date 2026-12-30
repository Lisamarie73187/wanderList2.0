'use client';

import type { DayGroup } from '../../../../../utils/groupPlacesByDay.ts';
import { Modal, SecondaryButton } from '../../../../ui/index.ts';
import { PLAN_DAY_TEXT } from './constants.ts';
import { DayPlanSteps } from './DayPlanSteps/index.tsx';
import { useDayPlanner, type DayPlanStep } from './useDayPlanner.ts';

interface DayPlannerProps {
  day: DayGroup;
  startDate: string;
}

const STEP_TITLES: Record<DayPlanStep, string> = {
  setup: 'Plan this day',
  planning: 'Planning your day',
  error: 'Plan this day',
  review: 'Review your day plan',
};

export const DayPlanner = ({ day, startDate }: DayPlannerProps) => {
  const planner = useDayPlanner(day.places, day.day, startDate);
  const title = STEP_TITLES[planner.step ?? 'setup'];

  return (
    <>
      <SecondaryButton
        text={PLAN_DAY_TEXT}
        size="sm"
        onClick={planner.start}
        disabled={!planner.canPlan}
      />
      <Modal
        title={title}
        size="lg"
        isOpen={planner.step !== null}
        onClose={planner.close}
      >
        <DayPlanSteps planner={planner} colorIndex={day.colorIndex} />
      </Modal>
    </>
  );
};
