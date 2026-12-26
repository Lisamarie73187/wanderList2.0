import type { PlaceCategory } from '../../../../types/placeCategory.ts';
import './CategoryIcon.css';
import { CATEGORY_ICON_PATHS } from './constants.ts';

export interface CategoryIconProps {
  category: PlaceCategory;
}

export const CategoryIcon = ({ category }: CategoryIconProps) => (
  <svg
    className="category-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {CATEGORY_ICON_PATHS[category].map((path) => (
      <path key={path} d={path} />
    ))}
  </svg>
);
