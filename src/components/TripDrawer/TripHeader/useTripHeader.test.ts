import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { createQueryWrapper } from '../../../test/createQueryWrapper.tsx';
import { useTripHeader } from './useTripHeader.ts';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock('../../../services/trips.ts', () => ({ deleteTrip: vi.fn() }));

const renderMenu = (isGuest: boolean, onSaveTrip = vi.fn()) =>
  renderHook(() => useTripHeader('t1', isGuest, onSaveTrip), {
    wrapper: createQueryWrapper(),
  });

describe('useTripHeader menu', () => {
  it('offers Edit and Delete to a member', () => {
    const { result } = renderMenu(false);

    expect(result.current.menuItems.map(({ id }) => id)).toEqual([
      'edit',
      'delete',
    ]);
  });

  it('puts Save trip first for a guest and opens the save dialog', () => {
    const onSaveTrip = vi.fn();
    const { result } = renderMenu(true, onSaveTrip);

    expect(result.current.menuItems.map(({ id }) => id)).toEqual([
      'save',
      'edit',
      'delete',
    ]);
    result.current.menuItems[0].onSelect();
    expect(onSaveTrip).toHaveBeenCalled();
  });
});
