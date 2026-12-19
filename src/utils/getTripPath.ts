const DASHBOARD_PATH = '/map';
const TRIP_QUERY_PARAM = 'trip';

export const getTripPath = (tripId: string): string =>
  `${DASHBOARD_PATH}?${TRIP_QUERY_PARAM}=${tripId}`;
