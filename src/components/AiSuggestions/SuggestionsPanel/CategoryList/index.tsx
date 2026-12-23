import type { SuggestionCategory } from '../../../../types/suggestionCategory.ts';
import { CardHeading, Photo } from '../../../ui/index.ts';
import './CategoryList.css';

interface CategoryListProps {
  categories: SuggestionCategory[];
}

export const CategoryList = ({ categories }: CategoryListProps) => (
  <ul className="category-list">
    {categories.map((category) => (
      <li key={category.label} className="category-list__item">
        <Photo src={null} />
        <div className="category-list__label">
          <CardHeading text={category.label} size="md" />
        </div>
      </li>
    ))}
  </ul>
);
