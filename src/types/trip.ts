export interface TripDetails {
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  notes: string;
}

export interface Trip extends TripDetails {
  id: string;
}
