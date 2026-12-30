import type { DayPlanRow } from '../../../../../../../types/dayPlan.ts';
import { NumberBadge, Photo } from '../../../../../../ui/index.ts';
import './DayPlanColumn.css';

interface DayPlanColumnProps {
  title: string;
  rows: DayPlanRow[];
  colorIndex: number;
}

export const DayPlanColumn = ({
  title,
  rows,
  colorIndex,
}: DayPlanColumnProps) => (
  <section className="day-plan-column" aria-label={title}>
    <h3 className="day-plan-column__title">{title}</h3>
    <ol className="day-plan-column__stops">
      {rows.map((row) => (
        <li key={row.id} className="day-plan-column__stop">
          <NumberBadge number={row.number} colorIndex={colorIndex} />
          <span className="day-plan-column__photo">
            <Photo src={row.photoSrc} fit="fill" />
          </span>
          <span className="day-plan-column__name">{row.name}</span>
          <span className="day-plan-column__time">{row.timeLabel}</span>
        </li>
      ))}
    </ol>
  </section>
);
