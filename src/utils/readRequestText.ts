export const MAX_TEXT_LENGTH = 200;

export const readText = (
  source: Record<string, unknown>,
  key: string,
  maxLength = MAX_TEXT_LENGTH,
) => {
  const value = source[key];

  return typeof value === 'string' && value.length <= maxLength
    ? value.trim()
    : null;
};

export const readOptionalText = (
  source: Record<string, unknown>,
  key: string,
  maxLength: number,
): string | null | false => {
  const value = source[key];

  if (value === null || value === undefined) {
    return null;
  }

  return typeof value === 'string' && value.length <= maxLength
    ? value.trim() || null
    : false;
};
