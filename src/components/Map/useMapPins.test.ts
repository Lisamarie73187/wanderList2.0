import { renderHook } from '@testing-library/react';
import type { Map as MapboxMap } from 'mapbox-gl';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { MapPin } from '../../types/mapPin.ts';
import { SELECTED_MIN_ZOOM } from './constants.ts';
import { useMapPins } from './useMapPins.ts';

vi.mock('mapbox-gl', () => {
  class FakeBounds {
    extend() {
      return this;
    }
  }
  class FakeMarker {
    setLngLat() {
      return this;
    }
    addTo() {
      return this;
    }
    remove() {}
  }

  return { default: { LngLatBounds: FakeBounds, Marker: FakeMarker } };
});

const pin: MapPin = {
  id: 'p1',
  day: 1,
  number: 1,
  colorIndex: 0,
  name: 'Bend',
  lng: -121.3,
  lat: 44.0,
};

const createMap = (isPinInView: boolean, zoom: number) => ({
  fitBounds: vi.fn(),
  easeTo: vi.fn(),
  getZoom: () => zoom,
  getBounds: () => ({ contains: () => isPinInView }),
});

const renderPins = (
  map: ReturnType<typeof createMap>,
  selected: string | null,
) =>
  renderHook(() =>
    useMapPins({
      mapRef: { current: map as unknown as MapboxMap },
      pins: [pin],
      selectedPlaceId: selected,
      onSelectPin: vi.fn(),
    }),
  );

beforeEach(() => {
  vi.clearAllMocks();
});

describe('useMapPins selection', () => {
  it('does not move the map when the selected pin is already in view', () => {
    const map = createMap(true, 6);

    renderPins(map, 'p1');

    expect(map.easeTo).not.toHaveBeenCalled();
  });

  it('moves to a selected pin that is off screen, never zooming out', () => {
    const map = createMap(false, 6);

    renderPins(map, 'p1');

    expect(map.easeTo).toHaveBeenCalledWith({
      center: [pin.lng, pin.lat],
      zoom: 6,
    });
  });

  it('zooms in to the minimum level from a very wide view', () => {
    const map = createMap(false, 1);

    renderPins(map, 'p1');

    expect(map.easeTo).toHaveBeenCalledWith({
      center: [pin.lng, pin.lat],
      zoom: SELECTED_MIN_ZOOM,
    });
  });

  it('fits the map to the pins', () => {
    const map = createMap(true, 6);

    renderPins(map, null);

    expect(map.fitBounds).toHaveBeenCalled();
  });

  it('keeps the view when a place is added to the trip', () => {
    const map = createMap(true, 6);
    const { rerender } = renderHook(
      ({ pins }) =>
        useMapPins({
          mapRef: { current: map as unknown as MapboxMap },
          pins,
          selectedPlaceId: null,
          onSelectPin: vi.fn(),
        }),
      { initialProps: { pins: [pin] } },
    );

    rerender({ pins: [pin, { ...pin, id: 'p2', number: 2 }] });

    expect(map.fitBounds).toHaveBeenCalledTimes(1);
  });
});
