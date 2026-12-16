import { Skeleton } from '../../../ui/index.ts';
import './PlacesListSkeleton.css';

export const PlacesListSkeleton = () => (
  <div role="status">
    <span className="places-list-skeleton__label">Loading places…</span>
    <Skeleton size="card" rows={3} />
  </div>
);
