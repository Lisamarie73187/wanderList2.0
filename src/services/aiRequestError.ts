import { AI_ALLOWANCE_SPENT } from '../types/aiAllowance.ts';

const STATUS_TOO_MANY_REQUESTS = 429;
const JSON_CONTENT_TYPE = 'application/json';

export type AiFailure = 'allowance_spent' | 'rate_limited' | 'failed';

export class AiRequestError extends Error {
  failure: AiFailure;

  constructor(failure: AiFailure, status: number) {
    super(`The AI request failed with ${status} (${failure}).`);
    this.failure = failure;
  }
}

const readErrorCode = async (response: Response): Promise<unknown> =>
  response.headers.get('Content-Type')?.includes(JSON_CONTENT_TYPE)
    ? ((await response.json().catch(() => null)) as { error?: unknown } | null)
        ?.error
    : null;

const getFailure = async (response: Response): Promise<AiFailure> => {
  if (response.status !== STATUS_TOO_MANY_REQUESTS) {
    return 'failed';
  }

  return (await readErrorCode(response)) === AI_ALLOWANCE_SPENT
    ? 'allowance_spent'
    : 'rate_limited';
};

export const toAiRequestError = async (
  response: Response,
): Promise<AiRequestError> =>
  new AiRequestError(await getFailure(response), response.status);

export const getAiFailure = (error: unknown): AiFailure | null => {
  if (!error) {
    return null;
  }

  return error instanceof AiRequestError ? error.failure : 'failed';
};
