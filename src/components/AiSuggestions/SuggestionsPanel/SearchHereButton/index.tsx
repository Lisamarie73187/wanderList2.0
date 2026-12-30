import { PrimaryButton } from '../../../ui/index.ts';
import './SearchHereButton.css';

const SEARCH_AREA_TEXT = 'Search this area';

interface SearchHereButtonProps {
  isLoading: boolean;
  onClick: () => void;
}

export const SearchHereButton = ({
  isLoading,
  onClick,
}: SearchHereButtonProps) => (
  <div className="search-here-button">
    <PrimaryButton
      text={SEARCH_AREA_TEXT}
      size="sm"
      onClick={onClick}
      isLoading={isLoading}
    />
  </div>
);
