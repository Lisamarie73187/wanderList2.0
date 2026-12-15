import mapboxgl from 'mapbox-gl';
import { useEffect, useRef, useState } from 'react';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
const MAP_STYLE = 'mapbox://styles/mapbox/streets-v12';
const INITIAL_CENTER: [number, number] = [0, 20];
const INITIAL_ZOOM = 1.5;

export const useMap = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasLoadFailed, setHasLoadFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;

    if (!MAPBOX_TOKEN || !container) {
      return;
    }

    let map: mapboxgl.Map | undefined;
    let isLoaded = false;

    try {
      map = new mapboxgl.Map({
        accessToken: MAPBOX_TOKEN,
        container,
        style: MAP_STYLE,
        center: INITIAL_CENTER,
        zoom: INITIAL_ZOOM,
      });
      map.addControl(new mapboxgl.NavigationControl());
      map.on('load', () => {
        isLoaded = true;
      });
      map.on('error', () => {
        if (!isLoaded) {
          setHasLoadFailed(true);
        }
      });
    } catch {
      // oxlint-disable-next-line react/set-state-in-effect
      setHasLoadFailed(true);
    }

    return () => map?.remove();
  }, []);

  return { containerRef, hasError: !MAPBOX_TOKEN || hasLoadFailed };
};
