export const isNewPinSet = (
  previousIds: ReadonlySet<string>,
  pinIds: string[],
): boolean => pinIds.length > 0 && !pinIds.some((id) => previousIds.has(id));
