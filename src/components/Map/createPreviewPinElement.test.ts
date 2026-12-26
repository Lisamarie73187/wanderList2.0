import { describe, expect, it, vi } from 'vitest';
import type { PreviewPin } from '../../types/previewPin.ts';
import { CATEGORY_ICON_PATHS } from '../ui/icons/CategoryIcon/constants.ts';
import { createPreviewPinElement } from './createPreviewPinElement.ts';

const pin: PreviewPin = {
  id: 'abc',
  name: 'Bean There',
  lng: -117.2,
  lat: 32.7,
  category: 'coffee',
};

describe('createPreviewPinElement', () => {
  it('makes a button named after the place that selects it', () => {
    const onSelect = vi.fn();
    const element = createPreviewPinElement(pin, onSelect);
    const button = element.querySelector('button');

    expect(button?.getAttribute('aria-label')).toBe('Preview: Bean There');
    expect(button?.getAttribute('aria-pressed')).toBe('false');

    button?.click();

    expect(onSelect).toHaveBeenCalledWith('abc');
  });

  it('draws the icon for the place category', () => {
    const element = createPreviewPinElement(pin, vi.fn());

    expect(element.querySelectorAll('svg path')).toHaveLength(
      CATEGORY_ICON_PATHS.coffee.length,
    );
  });

  it('puts only the name in the label', () => {
    const element = createPreviewPinElement(pin, vi.fn());
    const label = element.querySelector('.map-preview-pin__label');

    expect(label?.textContent).toBe('Bean There');
  });

  it('shows a name as plain text, never as markup', () => {
    const element = createPreviewPinElement(
      { ...pin, name: '<img src=x onerror=alert(1)>' },
      vi.fn(),
    );

    expect(element.querySelector('img')).toBeNull();
    expect(element.querySelector('.map-preview-pin__label')?.textContent).toBe(
      '<img src=x onerror=alert(1)>',
    );
  });
});
