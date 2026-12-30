import type { ExplorePlace } from './explorePlace.ts';

export interface DayPlanAddition {
  place: ExplorePlace;
  afterId: string;
}

export interface DayPlanApplication {
  day: number;
  orderedIds: string[];
  additions: DayPlanAddition[];
}
