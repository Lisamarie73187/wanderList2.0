export interface TripDetails {
  name: string;
  startDate: string;
  endDate: string;
}

export interface Trip extends TripDetails {
  id: string;
}
