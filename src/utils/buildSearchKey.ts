import type { MapArea } from '../types/mapArea.ts';

export const buildSearchKey = (query: string, area: MapArea): string =>
  `${query.trim().toLowerCase()}|${area.north},${area.south},${area.east},${area.west}`;
