import { Skeleton } from '../../ui/index.ts';
import './TripListSkeleton.css';

export const TripListSkeleton = () => (
  <div className="trip-list-skeleton" role="status">
    <span className="trip-list-skeleton__label">Loading your trips…</span>
    <Skeleton size="title" />
    <Skeleton size="card" rows={2} />
  </div>
);
