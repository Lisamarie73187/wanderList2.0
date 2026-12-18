import type { PlaceSuggestion } from '../../../../types/placeSuggestion.ts';
import {
  Body,
  CardHeading,
  PinIcon,
  VerticalContainer,
} from '../../../ui/index.ts';
import './PlaceSummary.css';

interface PlaceSummaryProps {
  suggestion: PlaceSuggestion | null;
}

export const PlaceSummary = ({ suggestion }: PlaceSummaryProps) => (
  <div className="place-summary">
    <span className="place-summary__icon">
      <PinIcon />
    </span>
    <VerticalContainer gap="sm">
      <CardHeading text={suggestion?.name ?? ''} />
      <Body text={suggestion?.address ?? ''} isMuted />
    </VerticalContainer>
  </div>
);
