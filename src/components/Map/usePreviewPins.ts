import mapboxgl from 'mapbox-gl';
import { useEffect, useRef, type RefObject } from 'react';
import type { PreviewPin } from '../../types/previewPin.ts';
import {
  LABELS_VISIBLE_CLASS,
  LABEL_MIN_ZOOM,
  PREVIEW_PIN_BUTTON_CLASS,
  SELECTED_PREVIEW_PIN_CLASS,
} from './constants.ts';
import { createPreviewPinElement } from './createPreviewPinElement.ts';

interface UsePreviewPinsOptions {
  mapRef: RefObject<mapboxgl.Map | null>;
  pins: PreviewPin[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export const usePreviewPins = ({
  mapRef,
  pins,
  selectedId,
  onSelect,
}: UsePreviewPinsOptions) => {
  const elementsRef = useRef(new globalThis.Map<string, HTMLElement>());

  useEffect(() => {
    const map = mapRef.current;
    const elements = elementsRef.current;

    if (!map) {
      return;
    }

    const markers = pins.map((pin) => {
      const element = createPreviewPinElement(pin, onSelect);

      elements.set(pin.id, element);

      return new mapboxgl.Marker({ element })
        .setLngLat([pin.lng, pin.lat])
        .addTo(map);
    });

    return () => {
      markers.forEach((marker) => marker.remove());
      elements.clear();
    };
  }, [mapRef, pins, onSelect]);

  useEffect(() => {
    const map = mapRef.current;

    if (!map) {
      return;
    }

    const container = map.getContainer();
    const updateLabels = () => {
      container.classList.toggle(
        LABELS_VISIBLE_CLASS,
        map.getZoom() >= LABEL_MIN_ZOOM,
      );
    };

    updateLabels();
    map.on('zoom', updateLabels);

    return () => {
      map.off('zoom', updateLabels);
      container.classList.remove(LABELS_VISIBLE_CLASS);
    };
  }, [mapRef]);

  useEffect(() => {
    elementsRef.current.forEach((element, id) => {
      const isSelected = id === selectedId;

      element.classList.toggle(SELECTED_PREVIEW_PIN_CLASS, isSelected);
      element
        .querySelector(`.${PREVIEW_PIN_BUTTON_CLASS}`)
        ?.setAttribute('aria-pressed', String(isSelected));
    });
  }, [pins, selectedId]);
};
