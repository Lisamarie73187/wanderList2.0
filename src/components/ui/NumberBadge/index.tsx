import './NumberBadge.css';

export interface NumberBadgeProps {
  number: number;
  colorIndex: number;
}

export const NumberBadge = ({ number, colorIndex }: NumberBadgeProps) => (
  <span className="number-badge" data-day-color={colorIndex}>
    {number}
  </span>
);
