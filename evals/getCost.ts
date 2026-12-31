import type { Usage } from './usage.ts';

const TOKENS_PER_PRICE = 1_000_000;
const HAIKU_INPUT_DOLLARS = 0.1;
const HAIKU_OUTPUT_DOLLARS = 0.5;
const GOOGLE_SEARCH_DOLLARS = 0.04;

export interface Cost {
  claudeDollars: number;
  googleDollarsIfNotFree: number;
  mostDollars: number;
}

export const getCost = ({
  inputTokens,
  outputTokens,
  googleCalls,
}: Usage): Cost => {
  const claudeDollars =
    (inputTokens * HAIKU_INPUT_DOLLARS + outputTokens * HAIKU_OUTPUT_DOLLARS) /
    TOKENS_PER_PRICE;
  const googleDollarsIfNotFree = googleCalls * GOOGLE_SEARCH_DOLLARS;

  return {
    claudeDollars,
    googleDollarsIfNotFree,
    mostDollars: claudeDollars + googleDollarsIfNotFree,
  };
};
