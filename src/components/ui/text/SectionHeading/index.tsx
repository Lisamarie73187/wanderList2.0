import './SectionHeading.css';

export interface SectionHeadingProps {
  text: string;
  id?: string;
}

export const SectionHeading = ({ text, id }: SectionHeadingProps) => (
  <h2 className="section-heading" id={id}>
    {text}
  </h2>
);
