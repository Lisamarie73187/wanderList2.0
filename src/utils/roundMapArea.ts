import type { MapArea } from '../types/mapArea.ts';

const AREA_DECIMALS = 2;

const roundEdge = (value: number): number =>
  Number(value.toFixed(AREA_DECIMALS));

export const roundMapArea = ({
  north,
  south,
  east,
  west,
}: MapArea): MapArea => ({
  north: roundEdge(north),
  south: roundEdge(south),
  east: roundEdge(east),
  west: roundEdge(west),
});
