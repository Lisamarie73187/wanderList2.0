import { PrimaryButton } from '../../ui/index.ts';
import './SearchHereButton.css';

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
      text="Explore here"
      size="sm"
      onClick={onClick}
      isLoading={isLoading}
    />
  </div>
);
