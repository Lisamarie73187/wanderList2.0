import type { ExploreResult } from '../../../../../types/exploreResult.ts';
import {
  Body,
  CardHeading,
  Photo,
  Rating,
  SecondaryButton,
} from '../../../../ui/index.ts';
import './ExploreResultRow.css';

const ADD_LABEL = 'Add to day';
const ADDED_LABEL = 'Added';

const ADD_BUTTON_TEXT: Record<'true' | 'false', string> = {
  true: ADDED_LABEL,
  false: ADD_LABEL,
};

interface ExploreResultRowProps {
  place: ExploreResult;
  isSelected: boolean;
  isAdded: boolean;
  reason: string | null;
  onSelect: () => void;
  onAdd: () => void;
}

export const ExploreResultRow = ({
  place,
  isSelected,
  isAdded,
  reason,
  onSelect,
  onAdd,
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
      {reason && <Body text={reason} size="sm" isMuted />}
      <div className="explore-result-row__action">
        <SecondaryButton
          text={ADD_BUTTON_TEXT[String(isAdded) as 'true' | 'false']}
          size="sm"
          disabled={isAdded}
          onClick={onAdd}
        />
      </div>
    </div>
  </li>
);
