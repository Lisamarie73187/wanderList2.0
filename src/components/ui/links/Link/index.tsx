import NextLink from 'next/link';
import './Link.css';

export interface LinkProps {
  text: string;
  href: string;
  isButton?: boolean;
}

export const Link = ({ text, href, isButton = false }: LinkProps) => {
  const buttonClassName = isButton ? 'link--button' : '';

  return (
    <NextLink className={`link ${buttonClassName}`} href={href}>
      {text}
    </NextLink>
  );
};
