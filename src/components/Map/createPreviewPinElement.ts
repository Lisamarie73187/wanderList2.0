import type { PreviewPin } from '../../types/previewPin.ts';
import {
  PREVIEW_PIN_BUTTON_CLASS,
  PREVIEW_PIN_CLASS,
  PREVIEW_PIN_LABEL_CLASS,
  PREVIEW_PIN_NAME_CLASS,
} from './constants.ts';
import { createCategoryIconElement } from './createCategoryIconElement.ts';

const createLabel = (name: string): HTMLElement => {
  const label = document.createElement('span');
  label.className = PREVIEW_PIN_LABEL_CLASS;

  const nameElement = document.createElement('span');
  nameElement.className = PREVIEW_PIN_NAME_CLASS;
  nameElement.textContent = name;
  label.append(nameElement);

  return label;
};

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
  button.append(createCategoryIconElement(pin.category));

  element.append(button, createLabel(pin.name));

  return element;
};
