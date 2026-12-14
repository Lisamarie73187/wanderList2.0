import './Skeleton.css';

export interface SkeletonProps {
  size: 'title' | 'card';
  rows?: number;
}

export const Skeleton = ({ size, rows = 1 }: SkeletonProps) => {
  // The rows are identical and never reorder, so their position names them.
  const rowKeys = Array.from({ length: rows }, (_, row) => `row-${row}`);

  return (
    <div className="skeleton-rows" aria-hidden="true">
      {rowKeys.map((key) => (
        <div key={key} className={`skeleton skeleton--${size}`} />
      ))}
    </div>
  );
};
