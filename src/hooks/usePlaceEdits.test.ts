import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createPlace } from '../test/createPlace.ts';
import { createQueryWrapper } from '../test/createQueryWrapper.tsx';
import {
  deletePlace,
  updatePlace,
  updatePlacePositions,
} from '../services/places.ts';
import { usePlaceEdits } from './usePlaceEdits.ts';

vi.mock('../services/places.ts', () => ({
  deletePlace: vi.fn(),
  updatePlace: vi.fn(),
  updatePlacePositions: vi.fn(),
}));

const places = [
  createPlace('a', 1, 0),
  createPlace('b', 2, 0),
  createPlace('c', 3, 0),
];

beforeEach(() => {
  vi.resetAllMocks();
});

describe('usePlaceEdits', () => {
  it('replaces a place with the saved row', async () => {
    const saved = { ...places[1], notes: 'Book ahead' };
    const setPlaces = vi.fn();

    vi.mocked(updatePlace).mockResolvedValue(saved);

    const { result } = renderHook(() => usePlaceEdits(places, setPlaces), {
      wrapper: createQueryWrapper(),
    });
    let wasSaved = false;

    await act(async () => {
      wasSaved = await result.current.savePlaceFields('b', {
        notes: 'Book ahead',
      });
    });

    expect(wasSaved).toBe(true);
    expect(updatePlace).toHaveBeenCalledWith('b', { notes: 'Book ahead' });
    expect(setPlaces).toHaveBeenCalledWith([places[0], saved, places[2]]);
    expect(result.current.editError).toBeNull();
    expect(result.current.isWorking).toBe(false);
  });

  it('exposes the error and keeps places when a save fails', async () => {
    const failure = new Error('save failed');
    const setPlaces = vi.fn();

    vi.mocked(updatePlace).mockRejectedValue(failure);

    const { result } = renderHook(() => usePlaceEdits(places, setPlaces), {
      wrapper: createQueryWrapper(),
    });
    let wasSaved = true;

    await act(async () => {
      wasSaved = await result.current.savePlaceFields('b', { notes: 'x' });
    });

    expect(wasSaved).toBe(false);
    await waitFor(() => expect(result.current.editFailure).toBe('save'));
    expect(result.current.editError).toBe(failure);
    expect(setPlaces).not.toHaveBeenCalled();
    expect(result.current.isWorking).toBe(false);
  });

  it('deletes a place, closes the empty day and saves only changed rows', async () => {
    const setPlaces = vi.fn();

    vi.mocked(deletePlace).mockResolvedValue();
    vi.mocked(updatePlacePositions).mockResolvedValue();

    const { result } = renderHook(() => usePlaceEdits(places, setPlaces), {
      wrapper: createQueryWrapper(),
    });
    let wasDeleted = false;

    await act(async () => {
      wasDeleted = await result.current.removePlace('b');
    });

    const compacted = [places[0], { ...places[2], day: 2 }];

    expect(wasDeleted).toBe(true);
    expect(deletePlace).toHaveBeenCalledWith('b');
    expect(updatePlacePositions).toHaveBeenCalledWith([compacted[1]]);
    expect(setPlaces).toHaveBeenLastCalledWith(compacted);
  });

  it('does not touch positions when the delete fails', async () => {
    const failure = new Error('delete failed');
    const setPlaces = vi.fn();

    vi.mocked(deletePlace).mockRejectedValue(failure);

    const { result } = renderHook(() => usePlaceEdits(places, setPlaces), {
      wrapper: createQueryWrapper(),
    });
    let wasDeleted = true;

    await act(async () => {
      wasDeleted = await result.current.removePlace('b');
    });

    expect(wasDeleted).toBe(false);
    await waitFor(() => expect(result.current.editFailure).toBe('delete'));
    expect(result.current.editError).toBe(failure);
    expect(updatePlacePositions).not.toHaveBeenCalled();
    expect(setPlaces).not.toHaveBeenCalled();
  });

  it('keeps the delete and reports a renumber failure', async () => {
    const failure = new Error('renumber failed');
    const setPlaces = vi.fn();

    vi.mocked(deletePlace).mockResolvedValue();
    vi.mocked(updatePlacePositions).mockRejectedValue(failure);

    const { result } = renderHook(() => usePlaceEdits(places, setPlaces), {
      wrapper: createQueryWrapper(),
    });
    let wasDeleted = false;

    await act(async () => {
      wasDeleted = await result.current.removePlace('b');
    });

    expect(wasDeleted).toBe(true);
    await waitFor(() => expect(result.current.editFailure).toBe('renumber'));
    expect(setPlaces).toHaveBeenCalledTimes(1);
    expect(setPlaces).toHaveBeenCalledWith([places[0], places[2]]);
  });

  it('clears the failure on request', async () => {
    vi.mocked(updatePlace).mockRejectedValue(new Error('save failed'));

    const { result } = renderHook(() => usePlaceEdits(places, vi.fn()), {
      wrapper: createQueryWrapper(),
    });

    await act(async () => {
      await result.current.savePlaceFields('b', { notes: 'x' });
    });
    act(() => result.current.clearEditFailure());

    expect(result.current.editFailure).toBeNull();
    expect(result.current.editError).toBeNull();
  });
});
