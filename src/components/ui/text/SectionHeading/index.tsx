import './SectionHeading.css';

export type SectionHeadingSize = 'md' | 'lg' | 'xl';

export interface SectionHeadingProps {
  text: string;
  size?: SectionHeadingSize;
  id?: string;
  colorIndex?: number;
}

const headingClass: Record<'true' | 'false', string> = {
  true: 'section-heading section-heading--pill',
  false: 'section-heading',
};

export const SectionHeading = ({
  text,
  size = 'xl',
  id,
  colorIndex,
}: SectionHeadingProps) => {
  const className =
    headingClass[String(colorIndex !== undefined) as 'true' | 'false'];

  return (
    <h2
      className={className}
      id={id}
      data-size={size}
      data-day-color={colorIndex}
    >
      {text}
    </h2>
  );
};
