export interface DayPlanStop {
  id: string;
  name: string;
  placeType: string | null;
  summary: string | null;
  address: string;
  lat: number;
  lng: number;
}

export interface DayPlanRequest {
  stops: DayPlanStop[];
}

export interface DayPlanEntry {
  id: string;
  time: string;
}

export interface DayPlan {
  order: DayPlanEntry[];
  reason: string;
}
