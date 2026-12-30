import { Body, Skeleton } from '../../../../../ui/index.ts';
import { LOADING_ROWS } from '../constants.ts';
import './DayPlanLoading.css';

interface DayPlanLoadingProps {
  text: string;
}

export const DayPlanLoading = ({ text }: DayPlanLoadingProps) => (
  <div className="day-plan-loading" role="status">
    <Body text={text} size="sm" isMuted />
    <Skeleton size="line" rows={LOADING_ROWS} />
  </div>
);
