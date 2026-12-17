import './Pill.css';

export interface PillProps {
  text: string;
}

export const Pill = ({ text }: PillProps) => (
  <span className="pill">{text}</span>
);
