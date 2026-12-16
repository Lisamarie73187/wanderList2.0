import type { ReactNode } from 'react';
import './CardHeading.css';

export interface CardHeadingProps {
  text?: string;
  children?: ReactNode;
}

export const CardHeading = ({ text, children }: CardHeadingProps) => (
  <h3 className="card-heading">{children ?? text}</h3>
);
