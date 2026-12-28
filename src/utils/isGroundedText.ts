const NUMBER_PATTERN = /\d+(?:\.\d+)?/g;
const UNSUPPORTED_CLAIMS =
  /\b(rated|rating|ratings|stars?|top-rated|best-rated|open|opens|closed|closes|hours|price|prices|priced|cheap|expensive|affordable|menu|famous|award|awards|winning|since|founded|locals|reviewers?|reviews?)\b|\$/i;

export const isGroundedText = (
  text: string,
  facts: (string | null)[],
): boolean => {
  if (UNSUPPORTED_CLAIMS.test(text)) {
    return false;
  }

  const factsText = facts.filter(Boolean).join(' ');
  const allowedNumbers = new Set(factsText.match(NUMBER_PATTERN) ?? []);

  return (text.match(NUMBER_PATTERN) ?? []).every((number) =>
    allowedNumbers.has(number),
  );
};
