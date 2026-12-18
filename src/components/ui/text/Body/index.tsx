import './Body.css';

export type BodySize = 'sm' | 'md';

export interface BodyProps {
  text: string;
  size?: BodySize;
  isMuted?: boolean;
  isClamped?: boolean;
  isTruncated?: boolean;
  isPreWrapped?: boolean;
}

export const Body = ({
  text,
  size = 'md',
  isMuted = false,
  isClamped = false,
  isTruncated = false,
  isPreWrapped = false,
}: BodyProps) => (
  <p
    className="body"
    data-size={size}
    data-muted={isMuted}
    data-clamped={isClamped}
    data-truncated={isTruncated}
    data-prewrapped={isPreWrapped}
  >
    {text}
  </p>
);
