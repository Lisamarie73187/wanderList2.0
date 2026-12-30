import type { SuggestionRow } from '../../../../../../../../types/dayPlan.ts';
import {
  Body,
  CardHeading,
  ChipLink,
  IconButton,
  Photo,
  Rating,
} from '../../../../../../../ui/index.ts';
import { WEBSITE_TEXT } from '../../../constants.ts';
import './SuggestionCard.css';

type ChosenKey = 'true' | 'false';

const ADD_LABEL: Record<ChosenKey, (name: string) => string> = {
  true: (name) => `Remove ${name} from your day`,
  false: (name) => `Add ${name} to your day`,
};

const ADD_ICON: Record<ChosenKey, 'check' | 'plus'> = {
  true: 'check',
  false: 'plus',
};

interface SuggestionCardProps {
  row: SuggestionRow;
  onToggle: (id: string) => void;
}

export const SuggestionCard = ({ row, onToggle }: SuggestionCardProps) => {
  const chosenKey = String(row.isChosen) as ChosenKey;

  return (
    <li className="suggestion-card" data-chosen={row.isChosen}>
      <div className="suggestion-card__photo">
        <Photo src={row.photoSrc} />
        <span className="suggestion-card__add">
          <IconButton
            label={ADD_LABEL[chosenKey](row.name)}
            icon={ADD_ICON[chosenKey]}
            isPressed={row.isChosen}
            onClick={() => onToggle(row.id)}
          />
        </span>
      </div>
      <div className="suggestion-card__body">
        <CardHeading text={row.name} size="md" isTruncated />
        {row.placeType && <Body text={row.placeType} size="sm" isMuted />}
        {row.rating !== null && (
          <Rating
            value={row.rating}
            reviewCount={row.reviewCount}
            variant="compact"
          />
        )}
        <p className="suggestion-card__reason">{row.reason}</p>
        {row.website && (
          <span className="suggestion-card__link">
            <ChipLink
              text={WEBSITE_TEXT}
              href={row.website}
              icon="globe"
              isExternal
            />
          </span>
        )}
      </div>
    </li>
  );
};
