const APPLY_ORDER_TEXT = 'Apply order';

export const formatApplyText = (addCount: number): string => {
  if (addCount === 0) {
    return APPLY_ORDER_TEXT;
  }

  return addCount === 1
    ? 'Apply and add 1 place'
    : `Apply and add ${addCount} places`;
};
