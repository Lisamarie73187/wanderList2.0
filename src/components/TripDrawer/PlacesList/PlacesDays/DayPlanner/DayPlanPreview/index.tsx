import type { DayPlanRow } from '../../../../../../types/dayPlan.ts';
import {
  Body,
  ErrorMessage,
  HorizontalContainer,
  NumberBadge,
  PrimaryButton,
  SecondaryButton,
} from '../../../../../ui/index.ts';
import {
  APPLY_ERROR_TEXT,
  APPLY_TEXT,
  DISMISS_TEXT,
  STALE_PLAN_TEXT,
  PLAN_PREVIEW_LABEL,
} from '../constants.ts';
import './DayPlanPreview.css';

interface DayPlanPreviewProps {
  rows: DayPlanRow[];
  reason: string;
  colorIndex: number;
  isStale: boolean;
  isApplying: boolean;
  hasApplyError: boolean;
  onApply: () => void;
  onDismiss: () => void;
}

export const DayPlanPreview = ({
  rows,
  reason,
  colorIndex,
  isStale,
  isApplying,
  hasApplyError,
  onApply,
  onDismiss,
}: DayPlanPreviewProps) => (
  <section className="day-plan-preview" aria-label={PLAN_PREVIEW_LABEL}>
    <Body text={reason} size="sm" />
    <ol className="day-plan-preview__stops">
      {rows.map((row) => (
        <li key={row.id} className="day-plan-preview__stop">
          <NumberBadge number={row.number} colorIndex={colorIndex} />
          <span className="day-plan-preview__name">{row.name}</span>
          <span className="day-plan-preview__time">{row.timeLabel}</span>
        </li>
      ))}
    </ol>
    {hasApplyError && <ErrorMessage type="error" message={APPLY_ERROR_TEXT} />}
    {isStale && <ErrorMessage type="warning" message={STALE_PLAN_TEXT} />}
    <HorizontalContainer>
      <PrimaryButton
        text={APPLY_TEXT}
        size="sm"
        onClick={onApply}
        disabled={isStale}
        isLoading={isApplying}
      />
      <SecondaryButton text={DISMISS_TEXT} size="sm" onClick={onDismiss} />
    </HorizontalContainer>
  </section>
);
