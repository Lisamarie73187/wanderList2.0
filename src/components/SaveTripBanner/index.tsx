'use client';

import { Body, Card, PrimaryButton, VerticalContainer } from '../ui/index.ts';
import { BANNER_TEXT, BUTTON_TEXT } from './constants.ts';

export interface SaveTripBannerProps {
  onSave: () => void;
}

export const SaveTripBanner = ({ onSave }: SaveTripBannerProps) => (
  <Card size="md">
    <VerticalContainer>
      <Body text={BANNER_TEXT} />
      <PrimaryButton text={BUTTON_TEXT} size="sm" onClick={onSave} />
    </VerticalContainer>
  </Card>
);
