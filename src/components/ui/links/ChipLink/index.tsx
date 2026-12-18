import { Icon, type IconName } from '../../icons/Icon/index.tsx';
import './ChipLink.css';

export interface ChipLinkProps {
  text: string;
  href: string;
  icon: IconName;
  isExternal?: boolean;
}

export const ChipLink = ({
  text,
  href,
  icon,
  isExternal = false,
}: ChipLinkProps) => {
  const externalTarget = isExternal ? '_blank' : undefined;
  const externalRel = isExternal ? 'noopener noreferrer' : undefined;

  return (
    <a
      className="chip-link"
      href={href}
      target={externalTarget}
      rel={externalRel}
    >
      <Icon name={icon} />
      {text}
    </a>
  );
};
