import type { ExplorePlace } from './explorePlace.ts';

export interface ExploreResult extends ExplorePlace {
  photoSrc: string | null;
}
