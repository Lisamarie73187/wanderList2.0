import { Body, Skeleton } from '../../../../../ui/index.ts';
import { LOADING_ROWS, PLANNING_TEXT } from '../constants.ts';
import './DayPlanLoading.css';

export const DayPlanLoading = () => (
  <div className="day-plan-loading" role="status">
    <Body text={PLANNING_TEXT} size="sm" isMuted />
    <Skeleton size="line" rows={LOADING_ROWS} />
  </div>
);
