import type { MapPin } from '../../types/mapPin.ts';
import { PIN_BUTTON_CLASS, PIN_CLASS } from './constants.ts';

const getPinLabel = (pin: MapPin): string =>
  `Day ${pin.day}, place ${pin.number}: ${pin.name}`;

export const createPinElement = (
  pin: MapPin,
  onSelect: (id: string) => void,
): HTMLElement => {
  const element = document.createElement('div');
  element.className = PIN_CLASS;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = PIN_BUTTON_CLASS;
  button.dataset.dayColor = String(pin.colorIndex);
  button.textContent = String(pin.number);
  button.setAttribute('aria-label', getPinLabel(pin));
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => onSelect(pin.id));

  element.append(button);

  return element;
};
