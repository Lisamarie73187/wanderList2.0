import mapboxgl from 'mapbox-gl';
import { useEffect, useRef, type RefObject } from 'react';
import type { MapPin } from '../../types/mapPin.ts';
import { isNewPinSet } from '../../utils/isNewPinSet.ts';
import {
  FIT_MAX_ZOOM,
  FIT_PADDING,
  PIN_BUTTON_CLASS,
  SELECTED_MIN_ZOOM,
  SELECTED_PIN_CLASS,
} from './constants.ts';
import { createPinElement } from './createPinElement.ts';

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
  const fittedIdsRef = useRef<ReadonlySet<string>>(new Set());
  const selectedPin = pins.find((pin) => pin.id === selectedPlaceId);
  const selectedLng = selectedPin?.lng;
  const selectedLat = selectedPin?.lat;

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

    const pinIds = pins.map(({ id }) => id);

    if (isNewPinSet(fittedIdsRef.current, pinIds)) {
      map.fitBounds(bounds, { padding: FIT_PADDING, maxZoom: FIT_MAX_ZOOM });
    }

    fittedIdsRef.current = new Set(pinIds);

    return () => {
      markers.forEach((marker) => marker.remove());
      elements.clear();
    };
  }, [mapRef, pins, onSelectPin]);

  useEffect(() => {
    elementsRef.current.forEach((element, id) => {
      const isSelected = id === selectedPlaceId;

      element.classList.toggle(SELECTED_PIN_CLASS, isSelected);
      element
        .querySelector(`.${PIN_BUTTON_CLASS}`)
        ?.setAttribute('aria-pressed', String(isSelected));
    });
  }, [pins, selectedPlaceId]);

  useEffect(() => {
    const map = mapRef.current;

    if (!map || selectedLng === undefined || selectedLat === undefined) {
      return;
    }

    if (map.getBounds()?.contains([selectedLng, selectedLat])) {
      return;
    }

    map.easeTo({
      center: [selectedLng, selectedLat],
      zoom: Math.max(map.getZoom(), SELECTED_MIN_ZOOM),
    });
  }, [mapRef, selectedPlaceId, selectedLng, selectedLat]);
};
