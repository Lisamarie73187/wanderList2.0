import type { ReactNode } from 'react';
import { DayPlanError } from '../DayPlanError/index.tsx';
import { DayPlanLoading } from '../DayPlanLoading/index.tsx';
import { DayPlanReview } from '../DayPlanReview/index.tsx';
import { DayPlanSetup } from '../DayPlanSetup/index.tsx';
import type { DayPlanner, DayPlanStep } from '../useDayPlanner.ts';

interface DayPlanStepsProps {
  planner: DayPlanner;
  colorIndex: number;
}

const SetupStep = ({ planner, colorIndex }: DayPlanStepsProps) => (
  <DayPlanSetup
    rows={planner.setupRows}
    colorIndex={colorIndex}
    canPlan={planner.canRunPlan}
    onToggle={planner.toggleFixed}
    onPlan={planner.runPlan}
    onCancel={planner.close}
  />
);

const PlanningStep = ({ planner }: DayPlanStepsProps) => (
  <DayPlanLoading text={planner.progressText} />
);

const ErrorStep = ({ planner }: DayPlanStepsProps) => {
  if (!planner.failure) {
    return null;
  }

  return <DayPlanError failure={planner.failure} onRetry={planner.start} />;
};

const ReviewStep = ({ planner, colorIndex }: DayPlanStepsProps) => (
  <DayPlanReview
    currentRows={planner.currentRows}
    suggestedRows={planner.planRows}
    suggestionGroups={planner.suggestionGroups}
    reason={planner.reason}
    applyText={planner.applyText}
    colorIndex={colorIndex}
    isStale={planner.isPlanStale}
    isApplying={planner.isApplying}
    hasApplyError={planner.hasApplyError}
    onApply={planner.apply}
    onToggleSuggestion={planner.toggleSuggestion}
    onCancel={planner.close}
  />
);

const STEP_SCREENS: Record<
  DayPlanStep,
  (props: DayPlanStepsProps) => ReactNode
> = {
  setup: SetupStep,
  planning: PlanningStep,
  error: ErrorStep,
  review: ReviewStep,
};

export const DayPlanSteps = ({ planner, colorIndex }: DayPlanStepsProps) => {
  if (!planner.step) {
    return null;
  }

  const Screen = STEP_SCREENS[planner.step];

  return <Screen planner={planner} colorIndex={colorIndex} />;
};
