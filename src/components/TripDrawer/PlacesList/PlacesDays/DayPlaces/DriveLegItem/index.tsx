import type { DriveLeg } from '../../../../../../types/driveLeg.ts';
import { formatDriveLeg } from '../../../../../../utils/formatDriveLeg.ts';
import {
  ArrowDownIcon,
  Body,
  HorizontalContainer,
} from '../../../../../ui/index.ts';
import './DriveLegItem.css';

interface DriveLegItemProps {
  leg: DriveLeg | null;
}

export const DriveLegItem = ({ leg }: DriveLegItemProps) => {
  if (!leg) {
    return null;
  }

  return (
    <li className="drive-leg-item">
      <HorizontalContainer>
        <ArrowDownIcon />
        <Body text={formatDriveLeg(leg)} isMuted />
      </HorizontalContainer>
    </li>
  );
};
