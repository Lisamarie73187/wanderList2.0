'use client';

import 'mapbox-gl/dist/mapbox-gl.css';
import { ErrorMessage } from '../ui/index.ts';
import './Map.css';
import { useMap } from './useMap.ts';

export const Map = () => {
  const { containerRef, hasError } = useMap();

  if (hasError) {
    return (
      <div className="map-message">
        <ErrorMessage type="error" message="The map couldn’t be loaded." />
      </div>
    );
  }

  return <div ref={containerRef} className="map" />;
};
