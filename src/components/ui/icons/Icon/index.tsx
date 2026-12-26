import './Icon.css';

export type IconName =
  | 'globe'
  | 'phone'
  | 'directions'
  | 'clock'
  | 'trash'
  | 'plus'
  | 'route'
  | 'more'
  | 'eye'
  | 'eye-off'
  | 'search'
  | 'arrow-left'
  | 'check';

export interface IconProps {
  name: IconName;
}

const ICON_PATHS: Record<IconName, string> = {
  globe:
    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
  phone:
    'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  directions: 'M3 11l19-9-9 19-2-8-8-2z',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  trash:
    'M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3',
  plus: 'M12 5v14M5 12h14',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  'eye-off':
    'M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.1 3.9M6.6 6.7A17 17 0 0 0 2 12s3.5 6 10 6a9.7 9.7 0 0 0 4.4-1M9.9 9.9a3 3 0 0 0 4.2 4.2',
  more: 'M4.5 10.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0zM10.5 10.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0zM16.5 10.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3',
  'arrow-left': 'M19 12H5M12 19l-7-7 7-7',
  check: 'M5 12l5 5 9-10',
  route:
    'M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15M9 19a3 3 0 1 0-6 0 3 3 0 0 0 6 0M21 5a3 3 0 1 0-6 0 3 3 0 0 0 6 0',
};

export const Icon = ({ name }: IconProps) => (
  <svg
    className="icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={ICON_PATHS[name]} />
  </svg>
);
