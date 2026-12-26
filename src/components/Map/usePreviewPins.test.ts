import { renderHook } from '@testing-library/react';
import type { Map as MapboxMap } from 'mapbox-gl';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { PreviewPin } from '../../types/previewPin.ts';
import {
  LABELS_VISIBLE_CLASS,
  LABEL_MIN_ZOOM,
  SELECTED_PREVIEW_PIN_CLASS,
} from './constants.ts';
import { usePreviewPins } from './usePreviewPins.ts';

const { markers } = vi.hoisted(() => ({
  markers: [] as { element: HTMLElement; remove: () => void }[],
}));

vi.mock('mapbox-gl', () => {
  class FakeMarker {
    element: HTMLElement;
    remove = vi.fn();

    constructor({ element }: { element: HTMLElement }) {
      this.element = element;
      markers.push(this);
    }

    setLngLat() {
      return this;
    }

    addTo() {
      return this;
    }
  }

  return { default: { Marker: FakeMarker } };
});

const pins: PreviewPin[] = [
  { id: 'a', name: 'Bean There', lng: -117.2, lat: 32.7, category: 'coffee' },
  { id: 'b', name: 'Cafe Two', lng: -117.1, lat: 32.8, category: 'parks' },
];

const createFakeMap = (zoom: number) => {
  const container = document.createElement('div');
  const listeners = new Map<string, () => void>();
  const state = { zoom };

  const map = {
    getContainer: () => container,
    getZoom: () => state.zoom,
    on: (event: string, listener: () => void) => listeners.set(event, listener),
    off: (event: string) => listeners.delete(event),
  };

  return {
    map: map as unknown as MapboxMap,
    container,
    zoomTo: (next: number) => {
      state.zoom = next;
      listeners.get('zoom')?.();
    },
  };
};

const renderPins = (
  map: MapboxMap,
  selectedId: string | null = null,
  onSelect = vi.fn(),
) => {
  const mapRef = { current: map };

  return renderHook(
    ({ selected }) =>
      usePreviewPins({ mapRef, pins, selectedId: selected, onSelect }),
    { initialProps: { selected: selectedId } },
  );
};

beforeEach(() => {
  markers.length = 0;
});

describe('usePreviewPins', () => {
  it('adds a marker for each pin and removes them on unmount', () => {
    const { map } = createFakeMap(10);
    const { unmount } = renderPins(map);

    expect(markers).toHaveLength(2);

    unmount();

    markers.forEach((marker) => expect(marker.remove).toHaveBeenCalled());
  });

  it('marks only the selected pin as selected and pressed', () => {
    const { map } = createFakeMap(10);
    const { rerender } = renderPins(map, 'a');
    const [first, second] = markers.map(({ element }) => element);

    expect(first.classList.contains(SELECTED_PREVIEW_PIN_CLASS)).toBe(true);
    expect(second.classList.contains(SELECTED_PREVIEW_PIN_CLASS)).toBe(false);
    expect(first.querySelector('button')?.getAttribute('aria-pressed')).toBe(
      'true',
    );

    rerender({ selected: 'b' });

    expect(first.classList.contains(SELECTED_PREVIEW_PIN_CLASS)).toBe(false);
    expect(second.classList.contains(SELECTED_PREVIEW_PIN_CLASS)).toBe(true);
  });

  it('shows names only once the map is zoomed in far enough', () => {
    const { map, container, zoomTo } = createFakeMap(LABEL_MIN_ZOOM - 1);
    renderPins(map);

    expect(container.classList.contains(LABELS_VISIBLE_CLASS)).toBe(false);

    zoomTo(LABEL_MIN_ZOOM);

    expect(container.classList.contains(LABELS_VISIBLE_CLASS)).toBe(true);

    zoomTo(LABEL_MIN_ZOOM - 3);

    expect(container.classList.contains(LABELS_VISIBLE_CLASS)).toBe(false);
  });

  it('shows names straight away when the map starts zoomed in', () => {
    const { map, container } = createFakeMap(LABEL_MIN_ZOOM + 2);
    renderPins(map);

    expect(container.classList.contains(LABELS_VISIBLE_CLASS)).toBe(true);
  });

  it('stops listening to the map and clears the class on unmount', () => {
    const { map, container } = createFakeMap(LABEL_MIN_ZOOM + 2);
    const { unmount } = renderPins(map);

    unmount();

    expect(container.classList.contains(LABELS_VISIBLE_CLASS)).toBe(false);
  });

  it('tells the caller which pin was clicked', () => {
    const { map } = createFakeMap(10);
    const onSelect = vi.fn();
    renderPins(map, null, onSelect);

    markers[1].element.querySelector('button')?.click();

    expect(onSelect).toHaveBeenCalledWith('b');
  });
});
