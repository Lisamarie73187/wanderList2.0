import './Body.css';

export interface BodyProps {
  text: string;
  isMuted?: boolean;
  isClamped?: boolean;
  isTruncated?: boolean;
}

export const Body = ({
  text,
  isMuted = false,
  isClamped = false,
  isTruncated = false,
}: BodyProps) => (
  <p
    className="body"
    data-muted={isMuted}
    data-clamped={isClamped}
    data-truncated={isTruncated}
  >
    {text}
  </p>
);
