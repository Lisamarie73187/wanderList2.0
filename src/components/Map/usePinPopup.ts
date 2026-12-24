import mapboxgl from 'mapbox-gl';
import { useEffect, type RefObject } from 'react';
import type { PreviewPin } from '../../types/previewPin.ts';

const POPUP_CLASS_NAME = 'map-popup';
const POPUP_MAX_WIDTH = '260px';
const POPUP_OFFSET: [number, number] = [0, -26];

interface UsePinPopupOptions {
  mapRef: RefObject<mapboxgl.Map | null>;
  pins: PreviewPin[];
  selectedPlaceId: string | null;
  offset?: [number, number];
}

export const usePinPopup = ({
  mapRef,
  pins,
  selectedPlaceId,
  offset = POPUP_OFFSET,
}: UsePinPopupOptions) => {
  useEffect(() => {
    const map = mapRef.current;
    const selectedPin = pins.find((pin) => pin.id === selectedPlaceId);

    if (!map || !selectedPin) {
      return;
    }

    const popup = new mapboxgl.Popup({
      anchor: 'bottom',
      className: POPUP_CLASS_NAME,
      closeButton: false,
      closeOnClick: false,
      maxWidth: POPUP_MAX_WIDTH,
      offset,
    })
      .setLngLat([selectedPin.lng, selectedPin.lat])
      .setText(selectedPin.name)
      .addTo(map);

    return () => {
      popup.remove();
    };
  }, [mapRef, pins, selectedPlaceId, offset]);
};
