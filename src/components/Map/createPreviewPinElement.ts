import type { PreviewPin } from '../../types/previewPin.ts';
import { PREVIEW_PIN_BUTTON_CLASS, PREVIEW_PIN_CLASS } from './constants.ts';

export const createPreviewPinElement = (
  pin: PreviewPin,
  onSelect: (id: string) => void,
): HTMLElement => {
  const element = document.createElement('div');
  element.className = PREVIEW_PIN_CLASS;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = PREVIEW_PIN_BUTTON_CLASS;
  button.setAttribute('aria-label', `Preview: ${pin.name}`);
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => onSelect(pin.id));

  element.append(button);

  return element;
};
