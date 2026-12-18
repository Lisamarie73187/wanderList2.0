import NextLink from 'next/link';
import './Link.css';

export interface LinkProps {
  text: string;
  href: string;
  isButton?: boolean;
  isExternal?: boolean;
}

export const Link = ({
  text,
  href,
  isButton = false,
  isExternal = false,
}: LinkProps) => {
  const buttonClassName = isButton ? 'link--button' : '';
  const className = `link ${buttonClassName}`;

  if (isExternal) {
    return (
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {text}
      </a>
    );
  }

  return (
    <NextLink className={className} href={href}>
      {text}
    </NextLink>
  );
};
