import type { DayPlanStop } from '../src/types/dayPlan.ts';
import { WEEKDAYS } from '../src/utils/parseHours.ts';

const ALL_DAY = 'Open 24 hours';

const everyDay = (times: string): string =>
  WEEKDAYS.map((day) => `${day}: ${times}`).join(' | ');

export const trail: DayPlanStop = {
  id: 'trail',
  name: 'Fern Ridge Trail',
  placeType: 'Hiking area',
  summary: 'Forest loop with valley views.',
  hours: everyDay(ALL_DAY),
  address: 'Dundee, OR 97115',
  lat: 45.29,
  lng: -123.03,
};

export const riverPark: DayPlanStop = {
  id: 'river-park',
  name: 'Heron Landing Park',
  placeType: 'Park',
  summary: 'Riverside park with walking paths.',
  hours: everyDay(ALL_DAY),
  address: 'Newberg, OR 97132',
  lat: 45.29,
  lng: -122.975,
};

export const bakery: DayPlanStop = {
  id: 'bakery',
  name: 'Morning Crumb Bakery',
  placeType: 'Bakery',
  summary: 'Small bakery with pastries and coffee.',
  hours: everyDay('7:00 – 11:00 AM'),
  address: 'Newberg, OR 97132',
  lat: 45.301,
  lng: -122.972,
};

export const lunchMarket: DayPlanStop = {
  id: 'lunch-market',
  name: 'Orchard Table Market',
  placeType: 'Restaurant',
  summary: 'Casual counter serving sandwiches and salads.',
  hours: everyDay('11:00 AM – 3:00 PM'),
  address: 'Dundee, OR 97115',
  lat: 45.278,
  lng: -123.01,
};

export const hillVineyard: DayPlanStop = {
  id: 'hill-vineyard',
  name: 'Red Clay Vineyard',
  placeType: 'Winery',
  summary: 'Hillside winery with a tasting room.',
  hours: everyDay('11:00 AM – 5:00 PM'),
  address: 'Dayton, OR 97114',
  lat: 45.262,
  lng: -123.045,
};

export const townCellar: DayPlanStop = {
  id: 'town-cellar',
  name: 'Depot Street Cellar',
  placeType: 'Winery',
  summary: 'Tasting room in a small downtown.',
  hours: everyDay('11:00 AM – 5:00 PM'),
  address: 'Carlton, OR 97111',
  lat: 45.294,
  lng: -123.176,
};

export const museum: DayPlanStop = {
  id: 'museum',
  name: 'Propeller Hall Museum',
  placeType: 'Museum',
  summary: 'Museum of historic aircraft.',
  hours: everyDay('10:00 AM – 5:00 PM'),
  address: 'McMinnville, OR 97128',
  lat: 45.204,
  lng: -123.145,
};

export const dinnerBistro: DayPlanStop = {
  id: 'dinner-bistro',
  name: 'Lantern Bistro',
  placeType: 'Restaurant',
  summary: 'Seasonal dinners in a small dining room.',
  hours: everyDay('5:00 – 9:00 PM'),
  address: 'Carlton, OR 97111',
  lat: 45.295,
  lng: -123.177,
};

export const inn: DayPlanStop = {
  id: 'inn',
  name: 'Third Street Inn',
  placeType: 'Hotel',
  summary: 'Downtown hotel.',
  hours: everyDay(ALL_DAY),
  address: 'McMinnville, OR 97128',
  lat: 45.211,
  lng: -123.197,
};

export const antiqueShop: DayPlanStop = {
  id: 'antique-shop',
  name: 'Old Mill Antiques',
  placeType: 'Antique store',
  summary: null,
  hours: null,
  address: 'Lafayette, OR 97127',
  lat: 45.244,
  lng: -123.114,
};

export const garden: DayPlanStop = {
  id: 'garden',
  name: 'Quiet Pond Garden',
  placeType: 'Garden',
  summary: null,
  hours: null,
  address: 'Newberg, OR 97132',
  lat: 45.31,
  lng: -122.96,
};
