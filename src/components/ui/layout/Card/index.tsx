import type { ReactNode } from 'react';
import './Card.css';

type CardSize = 'md' | 'lg';

export interface CardProps {
  children: ReactNode;
  size?: CardSize;
}

const SIZE_CLASS_NAMES: Record<CardSize, string> = {
  md: 'card--md',
  lg: 'card--lg',
};

export const Card = ({ children, size = 'md' }: CardProps) => (
  <div className={`card ${SIZE_CLASS_NAMES[size]}`}>{children}</div>
);
