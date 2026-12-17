import type { ReactNode } from 'react';
import './Card.css';

type CardSize = 'none' | 'md' | 'lg';

export interface CardProps {
  children: ReactNode;
  size?: CardSize;
}

const SIZE_CLASS_NAMES: Record<CardSize, string> = {
  none: 'card--none',
  md: 'card--md',
  lg: 'card--lg',
};

export const Card = ({ children, size = 'md' }: CardProps) => (
  <div className={`card ${SIZE_CLASS_NAMES[size]}`}>{children}</div>
);
