import type { MapPin } from '../../types/mapPin.ts';

export const SELECTED_PIN_CLASS = 'map-pin--selected';

export const createPinElement = (
  pin: MapPin,
  onSelect: (id: string) => void,
): HTMLElement => {
  const element = document.createElement('div');
  element.className = 'map-pin';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'map-pin__button';
  button.dataset.dayColor = String(pin.colorIndex);
  button.textContent = String(pin.number);
  button.setAttribute(
    'aria-label',
    `Day ${pin.day}, place ${pin.number}: ${pin.name}`,
  );
  button.addEventListener('click', () => onSelect(pin.id));

  element.append(button);

  return element;
};
