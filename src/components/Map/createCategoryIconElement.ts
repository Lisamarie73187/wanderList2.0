import type { PlaceCategory } from '../../types/placeCategory.ts';
import { CATEGORY_ICON_PATHS } from '../ui/icons/CategoryIcon/constants.ts';

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';
const PREVIEW_PIN_ICON_CLASS = 'map-preview-pin__icon';

export const createCategoryIconElement = (
  category: PlaceCategory,
): SVGElement => {
  const svg = document.createElementNS(SVG_NAMESPACE, 'svg');
  svg.setAttribute('class', PREVIEW_PIN_ICON_CLASS);
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  CATEGORY_ICON_PATHS[category].forEach((definition) => {
    const path = document.createElementNS(SVG_NAMESPACE, 'path');
    path.setAttribute('d', definition);
    svg.append(path);
  });

  return svg;
};
