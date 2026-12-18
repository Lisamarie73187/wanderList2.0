import type { NumberedPlace } from '../../../../../../types/place.ts';
import { DragHandle } from '../../../../../ui/index.ts';
import { PlaceCard } from '../../../PlaceCard/index.tsx';
import { useSortablePlaceCard } from './useSortablePlaceCard.ts';
import './SortablePlaceCard.css';

interface SortablePlaceCardProps {
  place: NumberedPlace;
  colorIndex: number;
  isSelected: boolean;
  isDisabled: boolean;
  onSelect: () => void;
  onOpenDetails: () => void;
}

export const SortablePlaceCard = ({
  place,
  colorIndex,
  isSelected,
  isDisabled,
  onSelect,
  onOpenDetails,
}: SortablePlaceCardProps) => {
  const { setNodeRef, dragHandle, className, style } = useSortablePlaceCard(
    place,
    isDisabled,
  );

  return (
    // oxlint-disable-next-line react/forbid-dom-props
    <li ref={setNodeRef} className={className} style={style}>
      <DragHandle
        label={dragHandle.label}
        describedBy={dragHandle.describedBy}
        isActive={dragHandle.isActive}
        isDisabled={dragHandle.isDisabled}
        onPointerDown={dragHandle.onPointerDown}
        onKeyDown={dragHandle.onKeyDown}
      />
      <PlaceCard
        place={place}
        colorIndex={colorIndex}
        isSelected={isSelected}
        onSelect={onSelect}
        onOpenDetails={onOpenDetails}
      />
    </li>
  );
};
