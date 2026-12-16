import type { Trip } from '../../../types/trip.ts';
import { TripCard } from '../TripCard/index.tsx';
import './TripItems.css';

export interface TripItemsProps {
  trips: Trip[];
}

export const TripItems = ({ trips }: TripItemsProps) => (
  <ul className="trip-items">
    {trips.map((trip) => (
      <TripCard
        key={trip.id}
        id={trip.id}
        name={trip.name}
        startDate={trip.startDate}
        endDate={trip.endDate}
      />
    ))}
  </ul>
);
