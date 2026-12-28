const HHMM_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;
const MINUTES_PER_HOUR = 60;

export const parseHhmm = (text: string): number | null => {
  const match = HHMM_PATTERN.exec(text);

  return match ? Number(match[1]) * MINUTES_PER_HOUR + Number(match[2]) : null;
};
