import type { ReactNode } from 'react';
import './CardHeading.css';

interface CardHeadingTextProps {
  text: string;
  children?: never;
}

interface CardHeadingWrapProps {
  text?: never;
  children: ReactNode;
}

export type CardHeadingProps = CardHeadingTextProps | CardHeadingWrapProps;

export const CardHeading = ({ text, children }: CardHeadingProps) => (
  <h3 className="card-heading">{children ?? text}</h3>
);
