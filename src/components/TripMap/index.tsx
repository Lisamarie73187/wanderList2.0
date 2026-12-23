'use client';

import { useState } from 'react';
import { useDayRoutes } from '../../hooks/useDayRoutes.ts';
import { useTripPlaces } from '../../hooks/useTripPlaces.ts';
import type { MapArea } from '../../types/mapArea.ts';
import { AddPlace } from '../AddPlace/index.tsx';
import { AiSuggestions } from '../AiSuggestions/index.tsx';
import { Map } from '../Map/index.tsx';
import { ErrorMessage, ToggleButton } from '../ui/index.ts';
import './TripMap.css';

const ROUTE_FALLBACK_MESSAGE =
  'Some routes couldn’t be found, so those days show straight lines.';

export const TripMap = () => {
  const { pins, selectedPlaceId, selectPlace, settledDays } = useTripPlaces();
  const [mapArea, setMapArea] = useState<MapArea | null>(null);
  const [isRouteShown, setIsRouteShown] = useState(false);
  const { routes, hasFallback } = useDayRoutes(settledDays, isRouteShown);

  return (
    <>
      <Map
        pins={pins}
        routes={routes}
        selectedPlaceId={selectedPlaceId}
        onSelectPin={selectPlace}
        onAreaChange={setMapArea}
      />
      <aside className="trip-map__controls" aria-label="Route controls">
        <ToggleButton
          text="Show route"
          icon="route"
          isOn={isRouteShown}
          onToggle={() => setIsRouteShown(!isRouteShown)}
        />
        {hasFallback && (
          <ErrorMessage type="warning" message={ROUTE_FALLBACK_MESSAGE} />
        )}
      </aside>
      <AiSuggestions area={mapArea} />
      <AddPlace />
    </>
  );
};
