import type { Coordinate } from '../src/types/coordinate.ts';

const EARTH_RADIUS_MILES = 3959;
const DEGREES_PER_HALF_TURN = 180;

const toRadians = (degrees: number): number =>
  (degrees * Math.PI) / DEGREES_PER_HALF_TURN;

const getMilesBetween = (from: Coordinate, to: Coordinate): number => {
  const latHalf = toRadians(to.lat - from.lat) / 2;
  const lngHalf = toRadians(to.lng - from.lng) / 2;
  const chord =
    Math.sin(latHalf) ** 2 +
    Math.cos(toRadians(from.lat)) *
      Math.cos(toRadians(to.lat)) *
      Math.sin(lngHalf) ** 2;

  return 2 * EARTH_RADIUS_MILES * Math.asin(Math.sqrt(chord));
};

export const getRouteMiles = (route: Coordinate[]): number =>
  route
    .slice(1)
    .reduce(
      (total, point, index) => total + getMilesBetween(route[index], point),
      0,
    );
