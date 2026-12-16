import mapboxgl from 'mapbox-gl';
import { useEffect, useRef, type RefObject } from 'react';
import type { MapPin } from '../../types/mapPin.ts';
import { createPinElement, SELECTED_PIN_CLASS } from './createPinElement.ts';

const FIT_PADDING = { top: 90, right: 90, bottom: 60, left: 60 };
const FIT_MAX_ZOOM = 14;

interface UseMapPinsOptions {
  mapRef: RefObject<mapboxgl.Map | null>;
  pins: MapPin[];
  selectedPlaceId: string | null;
  onSelectPin: (id: string) => void;
}

export const useMapPins = ({
  mapRef,
  pins,
  selectedPlaceId,
  onSelectPin,
}: UseMapPinsOptions) => {
  const elementsRef = useRef(new globalThis.Map<string, HTMLElement>());

  useEffect(() => {
    const map = mapRef.current;
    const elements = elementsRef.current;

    if (!map) {
      return;
    }

    const bounds = new mapboxgl.LngLatBounds();
    const markers = pins.map((pin) => {
      const element = createPinElement(pin, onSelectPin);

      elements.set(pin.id, element);
      bounds.extend([pin.lng, pin.lat]);

      return new mapboxgl.Marker({ element })
        .setLngLat([pin.lng, pin.lat])
        .addTo(map);
    });

    if (pins.length) {
      map.fitBounds(bounds, { padding: FIT_PADDING, maxZoom: FIT_MAX_ZOOM });
    }

    return () => {
      markers.forEach((marker) => marker.remove());
      elements.clear();
    };
  }, [mapRef, pins, onSelectPin]);

  useEffect(() => {
    const map = mapRef.current;
    const selectedPin = pins.find((pin) => pin.id === selectedPlaceId);

    elementsRef.current.forEach((element, id) =>
      element.classList.toggle(SELECTED_PIN_CLASS, id === selectedPlaceId),
    );

    if (!map || !selectedPin) {
      return;
    }

    map.panTo([selectedPin.lng, selectedPin.lat]);
  }, [mapRef, pins, selectedPlaceId]);
};
