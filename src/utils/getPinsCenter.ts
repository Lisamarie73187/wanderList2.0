import type { Coordinate } from '../types/coordinate.ts';

export const getPinsCenter = (pins: Coordinate[]): Coordinate | null => {
  if (pins.length === 0) {
    return null;
  }

  const total = pins.reduce(
    (sum, { lat, lng }) => ({ lat: sum.lat + lat, lng: sum.lng + lng }),
    { lat: 0, lng: 0 },
  );

  return { lat: total.lat / pins.length, lng: total.lng / pins.length };
};
