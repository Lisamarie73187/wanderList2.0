import type {
  DayPlanRow,
  SuggestionGroup,
} from '../../../../../../types/dayPlan.ts';
import {
  Body,
  ErrorMessage,
  HorizontalContainer,
  PrimaryButton,
  SecondaryButton,
} from '../../../../../ui/index.ts';
import {
  APPLY_ERROR_TEXT,
  CANCEL_TEXT,
  CURRENT_ORDER_TITLE,
  STALE_PLAN_TEXT,
  SUGGESTED_ORDER_TITLE,
  TIMES_NOTE,
} from '../constants.ts';
import { DayPlanColumn } from './DayPlanColumn/index.tsx';
import { DayPlanSuggestions } from './DayPlanSuggestions/index.tsx';
import './DayPlanReview.css';

interface DayPlanReviewProps {
  currentRows: DayPlanRow[];
  suggestedRows: DayPlanRow[];
  suggestionGroups: SuggestionGroup[];
  reason: string;
  applyText: string;
  colorIndex: number;
  isStale: boolean;
  isApplying: boolean;
  hasApplyError: boolean;
  onApply: () => void;
  onToggleSuggestion: (id: string) => void;
  onCancel: () => void;
}

export const DayPlanReview = ({
  currentRows,
  suggestedRows,
  suggestionGroups,
  reason,
  applyText,
  colorIndex,
  isStale,
  isApplying,
  hasApplyError,
  onApply,
  onToggleSuggestion,
  onCancel,
}: DayPlanReviewProps) => (
  <div className="day-plan-review">
    <Body text={reason} size="sm" />
    <div className="day-plan-review__columns">
      <DayPlanColumn
        title={CURRENT_ORDER_TITLE}
        rows={currentRows}
        colorIndex={colorIndex}
      />
      <DayPlanColumn
        title={SUGGESTED_ORDER_TITLE}
        rows={suggestedRows}
        colorIndex={colorIndex}
      />
    </div>
    <Body text={TIMES_NOTE} size="sm" isMuted />
    <DayPlanSuggestions
      groups={suggestionGroups}
      onToggle={onToggleSuggestion}
    />
    {hasApplyError && <ErrorMessage type="error" message={APPLY_ERROR_TEXT} />}
    {isStale && <ErrorMessage type="warning" message={STALE_PLAN_TEXT} />}
    <HorizontalContainer>
      <PrimaryButton
        text={applyText}
        onClick={onApply}
        disabled={isStale}
        isLoading={isApplying}
      />
      <SecondaryButton text={CANCEL_TEXT} onClick={onCancel} />
    </HorizontalContainer>
  </div>
);
