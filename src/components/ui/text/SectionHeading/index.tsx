import './SectionHeading.css';

export interface SectionHeadingProps {
  text: string;
  id?: string;
  colorIndex?: number;
}

const headingClass: Record<'true' | 'false', string> = {
  true: 'section-heading section-heading--pill',
  false: 'section-heading',
};

export const SectionHeading = ({
  text,
  id,
  colorIndex,
}: SectionHeadingProps) => {
  const className =
    headingClass[String(colorIndex !== undefined) as 'true' | 'false'];

  return (
    <h2 className={className} id={id} data-day-color={colorIndex}>
      {text}
    </h2>
  );
};
