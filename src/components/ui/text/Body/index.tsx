import './Body.css';

export interface BodyProps {
  text: string;
  isMuted?: boolean;
}

export const Body = ({ text, isMuted = false }: BodyProps) => {
  const mutedClassName = isMuted ? 'body--muted' : '';

  return <p className={`body ${mutedClassName}`}>{text}</p>;
};
