export const hasSameIds = (
  currentIds: string[],
  orderedIds: string[],
): boolean =>
  currentIds.length === orderedIds.length &&
  new Set(orderedIds).size === orderedIds.length &&
  currentIds.every((id) => orderedIds.includes(id));
