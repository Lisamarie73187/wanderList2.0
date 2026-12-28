import { parseClockTime } from './parseClockTime.ts';

export interface TimeRange {
  start: number;
  end: number;
}

const RANGE_SEPARATOR_PATTERN = /\s*[–—-]\s*/;
const RANGE_PART_COUNT = 2;
const MERIDIEM_PATTERN = /(AM|PM)$/i;
const BARE_TIME_PATTERN = /^\d{1,2}(?::\d{2})?$/;

const borrowMeridiem = (startText: string, endText: string): string => {
  const meridiem = MERIDIEM_PATTERN.exec(endText.trim())?.[1];
  const bareStart = startText.trim();

  return meridiem && BARE_TIME_PATTERN.test(bareStart)
    ? `${bareStart} ${meridiem}`
    : startText;
};

export const parseTimeRange = (text: string): TimeRange | null => {
  const parts = text.split(RANGE_SEPARATOR_PATTERN);

  if (parts.length !== RANGE_PART_COUNT) {
    return null;
  }

  const [startText, endText] = parts;
  const completedStartText = borrowMeridiem(startText, endText);
  const start = parseClockTime(completedStartText);
  const end = parseClockTime(endText);

  if (start === null || end === null) {
    return null;
  }

  const isBorrowed = completedStartText !== startText;

  return isBorrowed && start > end ? null : { start, end };
};
