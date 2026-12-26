import type { ExploreResult } from '../../../../../types/exploreResult.ts';
import {
  Body,
  CardHeading,
  CategoryIcon,
  IconButton,
  Photo,
  Rating,
  Skeleton,
} from '../../../../ui/index.ts';
import { getPlaceCategory } from '../../../../../utils/getPlaceCategory.ts';
import './ExploreResultRow.css';

const ADD_LABEL = 'Add to day';
const ADDED_LABEL = 'Added';

const ADD_BUTTON_LABEL: Record<'true' | 'false', string> = {
  true: ADDED_LABEL,
  false: ADD_LABEL,
};

const ADD_BUTTON_ICON: Record<'true' | 'false', 'check' | 'plus'> = {
  true: 'check',
  false: 'plus',
};

interface ExploreResultRowProps {
  place: ExploreResult;
  isSelected: boolean;
  isAdded: boolean;
  reason: string | null;
  isReasonLoading: boolean;
  onSelect: () => void;
  onAdd: () => void;
}

export const ExploreResultRow = ({
  place,
  isSelected,
  isAdded,
  reason,
  isReasonLoading,
  onSelect,
  onAdd,
}: ExploreResultRowProps) => {
  const addKey = String(isAdded) as 'true' | 'false';
  const category = getPlaceCategory(place.primaryType);
  const isReasonPending = isReasonLoading && reason === null;

  return (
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
        {place.placeType && (
          <div className="explore-result-row__type">
            <CategoryIcon category={category} />
            <Body text={place.placeType} size="sm" isMuted />
          </div>
        )}
        {place.rating !== null && (
          <Rating value={place.rating} variant="compact" />
        )}
        {reason && <Body text={reason} size="sm" isMuted />}
        {isReasonPending && <Skeleton size="line" />}
      </div>
      <div className="explore-result-row__action">
        <IconButton
          label={ADD_BUTTON_LABEL[addKey]}
          icon={ADD_BUTTON_ICON[addKey]}
          disabled={isAdded}
          onClick={onAdd}
        />
      </div>
    </li>
  );
};
