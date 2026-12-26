import './Skeleton.css';

export interface SkeletonProps {
  size: 'title' | 'card' | 'line';
  rows?: number;
  columns?: 1 | 2;
}

export const Skeleton = ({ size, rows = 1, columns = 1 }: SkeletonProps) => {
  const rowKeys = Array.from({ length: rows }, (_, row) => `row-${row}`);

  return (
    <div className="skeleton-rows" data-columns={columns} aria-hidden="true">
      {rowKeys.map((key) => (
        <div key={key} className={`skeleton skeleton--${size}`} />
      ))}
    </div>
  );
};
