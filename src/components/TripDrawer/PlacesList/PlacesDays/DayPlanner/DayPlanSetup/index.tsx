import {
  Body,
  HorizontalContainer,
  NumberBadge,
  PrimaryButton,
  SecondaryButton,
  ToggleButton,
} from '../../../../../ui/index.ts';
import {
  CANCEL_TEXT,
  RUN_PLAN_TEXT,
  SETUP_LABEL,
  SETUP_TEXT,
} from '../constants.ts';
import type { DayPlanSetupRow } from '../useDayPlanSetup.ts';
import './DayPlanSetup.css';

interface DayPlanSetupProps {
  rows: DayPlanSetupRow[];
  colorIndex: number;
  canPlan: boolean;
  onToggle: (id: string) => void;
  onPlan: () => void;
  onCancel: () => void;
}

export const DayPlanSetup = ({
  rows,
  colorIndex,
  canPlan,
  onToggle,
  onPlan,
  onCancel,
}: DayPlanSetupProps) => (
  <section className="day-plan-setup" aria-label={SETUP_LABEL}>
    <Body text={SETUP_TEXT} size="sm" />
    <ul className="day-plan-setup__stops">
      {rows.map((row) => (
        <li key={row.id} className="day-plan-setup__stop">
          <NumberBadge number={row.number} colorIndex={colorIndex} />
          <ToggleButton
            text={row.name}
            icon="check"
            isOn={row.isFixed}
            onToggle={() => onToggle(row.id)}
          />
        </li>
      ))}
    </ul>
    <HorizontalContainer>
      <PrimaryButton
        text={RUN_PLAN_TEXT}
        size="sm"
        onClick={onPlan}
        disabled={!canPlan}
      />
      <SecondaryButton text={CANCEL_TEXT} size="sm" onClick={onCancel} />
    </HorizontalContainer>
  </section>
);
