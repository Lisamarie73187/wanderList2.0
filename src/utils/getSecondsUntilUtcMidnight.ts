const MS_PER_SECOND = 1000;

export const getSecondsUntilUtcMidnight = (now: Date): number => {
  const nextMidnight = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + 1,
  );

  return Math.ceil((nextMidnight - now.getTime()) / MS_PER_SECOND);
};
