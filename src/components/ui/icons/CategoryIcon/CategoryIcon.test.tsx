import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { PlaceCategory } from '../../../../types/placeCategory.ts';
import { CategoryIcon } from './index.tsx';
import { CATEGORY_ICON_PATHS } from './constants.ts';

const CATEGORIES = Object.keys(CATEGORY_ICON_PATHS) as PlaceCategory[];

describe('CategoryIcon', () => {
  it('has an icon for all sixteen categories', () => {
    expect(CATEGORIES).toHaveLength(16);
  });

  it.each(CATEGORIES)('draws the %s icon as decoration', (category) => {
    const { container } = render(<CategoryIcon category={category} />);

    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe(
      'true',
    );
    expect(container.querySelectorAll('path')).toHaveLength(
      CATEGORY_ICON_PATHS[category].length,
    );
  });

  it.each(CATEGORIES)('gives every %s path a drawing', (category) => {
    CATEGORY_ICON_PATHS[category].forEach((path) => {
      expect(path.startsWith('M')).toBe(true);
    });
  });
});
