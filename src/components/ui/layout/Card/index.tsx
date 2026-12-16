import type { ReactNode } from 'react';
import './Card.css';

export interface CardProps {
  children: ReactNode;
}

export const Card = ({ children }: CardProps) => (
  <div className="card">{children}</div>
);
