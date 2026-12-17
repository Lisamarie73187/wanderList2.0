const STOP_LABELS: Record<'true' | 'false', string> = {
  true: 'stop',
  false: 'stops',
};

export const formatStopCount = (count: number): string =>
  `${count} ${STOP_LABELS[String(count === 1) as 'true' | 'false']}`;
