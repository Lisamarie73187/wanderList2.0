import type { PlaceCategory } from '../../../../types/placeCategory.ts';

export const CATEGORY_ICON_PATHS: Record<PlaceCategory, string[]> = {
  hiking: [
    'M7 4c1.4 0 2.4 1.5 2.4 3.4S8.4 11 7 11 4.6 9.3 4.6 7.4 5.6 4 7 4z',
    'M7 14v2.5',
    'M16 9c1.4 0 2.4 1.5 2.4 3.4S17.4 16 16 16s-2.4-1.7-2.4-3.6S14.6 9 16 9z',
    'M16 19v2',
  ],
  camping: ['M3 20L12 4l9 16H3z', 'M9.5 20l2.5-5 2.5 5'],
  sightseeing: [
    'M4 8h3l1.5-2h7L17 8h3v11H4z',
    'M12 11a3.5 3.5 0 100 7 3.5 3.5 0 000-7z',
  ],
  waterfalls: [
    'M3 8c2-2 4 2 6 0s4 2 6 0 4 2 6 0',
    'M3 13c2-2 4 2 6 0s4 2 6 0 4 2 6 0',
    'M3 18c2-2 4 2 6 0s4 2 6 0 4 2 6 0',
  ],
  restaurants: ['M6 3v6a2 2 0 004 0V3', 'M8 11v10', 'M17 21V3c-2 2-3 5-3 8h3'],
  coffee: [
    'M5 9h11v5a5 5 0 01-5 5h-1a5 5 0 01-5-5V9z',
    'M16 10h2a2 2 0 010 4h-2',
    'M8 3v2M11 3v2M14 3v2',
  ],
  wineries: ['M8 3h8l-.5 6a3.5 3.5 0 01-7 0L8 3z', 'M12 12.5V20', 'M8.5 21h7'],
  breweries: [
    'M5 8h11v12H5z',
    'M16 11h2a2 2 0 012 2v2a2 2 0 01-2 2h-2',
    'M8 12v4M12 12v4',
    'M5 8c0-2 2-3 3-2 1-2 4-2 5 0 1-1 3 0 3 2',
  ],
  museums: ['M3 9l9-5 9 5H3z', 'M5 9v9M9.5 9v9M14.5 9v9M19 9v9', 'M3 20h18'],
  scenic: [
    'M6 6h3v6H6zM15 6h3v6h-3z',
    'M9 9h6',
    'M4 12h6v5a3 3 0 01-6 0v-5zM14 12h6v5a3 3 0 01-6 0v-5z',
  ],
  beaches: [
    'M12 4a8 8 0 018 8H4a8 8 0 018-8z',
    'M12 12v8',
    'M12 20a2 2 0 002-2',
  ],
  parks: ['M12 3l5 8h-3l4 6H6l4-6H7l5-8z', 'M12 17v4'],
  hotels: [
    'M3 18v-7a2 2 0 012-2h14a2 2 0 012 2v7',
    'M3 15h18',
    'M3 21v-3M21 21v-3',
    'M7 9V7h10v2',
  ],
  shopping: ['M5 8h14l-1 12H6L5 8z', 'M9 8a3 3 0 016 0'],
  mountains: ['M3 19L9 8l4 6 3-4 5 9H3z'],
  other: [
    'M12 21s-6-5.5-6-10.5a6 6 0 0112 0C18 15.5 12 21 12 21z',
    'M12 8.5a2 2 0 100 4 2 2 0 000-4z',
  ],
};
