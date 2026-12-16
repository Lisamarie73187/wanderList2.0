import './Body.css';

export interface BodyProps {
  text: string;
  isMuted?: boolean;
  isClamped?: boolean;
}

export const Body = ({
  text,
  isMuted = false,
  isClamped = false,
}: BodyProps) => {
  const mutedClassName = isMuted ? 'body--muted' : '';
  const clampedClassName = isClamped ? 'body--clamped' : '';

  return <p className={`body ${mutedClassName} ${clampedClassName}`}>{text}</p>;
};
