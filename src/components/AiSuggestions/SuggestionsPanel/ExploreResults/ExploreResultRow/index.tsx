import type { ExploreResult } from '../../../../../types/exploreResult.ts';
import { CardHeading, Photo, Rating } from '../../../../ui/index.ts';
import './ExploreResultRow.css';

interface ExploreResultRowProps {
  place: ExploreResult;
  isSelected: boolean;
  onSelect: () => void;
}

export const ExploreResultRow = ({
  place,
  isSelected,
  onSelect,
}: ExploreResultRowProps) => (
  <li className="explore-result-row" data-selected={isSelected}>
    <div className="explore-result-row__photo">
      <Photo src={place.photoSrc} fit="fill" />
    </div>
    <div className="explore-result-row__details">
      <CardHeading
        text={place.name}
        size="md"
        isTruncated
        isSelected={isSelected}
        onSelect={onSelect}
      />
      {place.rating !== null && (
        <Rating value={place.rating} variant="compact" />
      )}
    </div>
  </li>
);
