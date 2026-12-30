export interface IdAfter {
  id: string;
  afterId: string;
}

export const insertAfterIds = (
  orderedIds: string[],
  inserts: IdAfter[],
): string[] => {
  const placed = orderedIds.flatMap((orderedId) => [
    orderedId,
    ...inserts
      .filter(({ afterId }) => afterId === orderedId)
      .map(({ id }) => id),
  ]);
  const unplaced = inserts
    .filter(({ afterId }) => !orderedIds.includes(afterId))
    .map(({ id }) => id);

  return [...placed, ...unplaced];
};
