import type {
  CategoryTile,
  SuggestionCategory,
} from '../../../../types/suggestionCategory.ts';
import { CardHeading, Photo } from '../../../ui/index.ts';
import './CategoryList.css';

interface CategoryListProps {
  categories: CategoryTile[];
  onSelect: (category: SuggestionCategory) => void;
}

export const CategoryList = ({ categories, onSelect }: CategoryListProps) => (
  <ul className="category-list">
    {categories.map((category) => (
      <li key={category.label} className="category-list__item">
        <Photo src={category.photoSrc} />
        <div className="category-list__label">
          <CardHeading
            text={category.label}
            size="md"
            onSelect={() => onSelect(category)}
          />
        </div>
      </li>
    ))}
  </ul>
);
