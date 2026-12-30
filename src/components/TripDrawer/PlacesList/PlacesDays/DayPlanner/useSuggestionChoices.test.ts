import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useSuggestionChoices } from './useSuggestionChoices.ts';

describe('useSuggestionChoices', () => {
  it('starts with nothing chosen', () => {
    const { result } = renderHook(() => useSuggestionChoices());

    expect(result.current.chosenIds).toEqual([]);
  });

  it('chooses and unchooses a place', () => {
    const { result } = renderHook(() => useSuggestionChoices());

    act(() => result.current.toggle('g1'));
    act(() => result.current.toggle('g2'));
    act(() => result.current.toggle('g1'));

    expect(result.current.chosenIds).toEqual(['g2']);
  });

  it('forgets every choice on reset', () => {
    const { result } = renderHook(() => useSuggestionChoices());

    act(() => result.current.toggle('g1'));
    act(() => result.current.reset());

    expect(result.current.chosenIds).toEqual([]);
  });
});
