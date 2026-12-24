import type { MapArea } from '../types/mapArea.ts';
import { snapMapArea } from './snapMapArea.ts';

export const isSameArea = (first: MapArea, second: MapArea): boolean => {
  const a = snapMapArea(first);
  const b = snapMapArea(second);

  return (
    a.north === b.north &&
    a.south === b.south &&
    a.east === b.east &&
    a.west === b.west
  );
};
