import { AI_ALLOWANCE_SPENT } from '../../../types/aiAllowance.ts';
import { AiError } from '../../../services/aiCategories.ts';
import { GoogleApiError } from '../../../services/googleApi.ts';

const NO_STORE = 'no-store';
const STATUS_BAD_REQUEST = 400;
const STATUS_UNAUTHORIZED = 401;
const STATUS_NOT_FOUND = 404;
const STATUS_TOO_MANY_REQUESTS = 429;
const STATUS_INTERNAL_ERROR = 500;
const STATUS_BAD_GATEWAY = 502;

export const badRequest = () =>
  new Response(null, { status: STATUS_BAD_REQUEST });

export const unauthorized = () =>
  new Response(null, { status: STATUS_UNAUTHORIZED });

export const tooManyRequests = (retryAfterSeconds: number) =>
  new Response(null, {
    status: STATUS_TOO_MANY_REQUESTS,
    headers: { 'Retry-After': String(retryAfterSeconds) },
  });

export const allowanceSpent = (retryAfterSeconds: number) =>
  Response.json(
    { error: AI_ALLOWANCE_SPENT },
    {
      status: STATUS_TOO_MANY_REQUESTS,
      headers: { 'Retry-After': String(retryAfterSeconds) },
    },
  );

export const notFound = () => new Response(null, { status: STATUS_NOT_FOUND });

export const jsonNoStore = (body: unknown) =>
  Response.json(body, { headers: { 'Cache-Control': NO_STORE } });

const isConfigError = (error: unknown): boolean =>
  (error instanceof GoogleApiError || error instanceof AiError) &&
  error.kind === 'config';

export const errorResponse = (error: unknown) =>
  new Response(null, {
    status: isConfigError(error) ? STATUS_INTERNAL_ERROR : STATUS_BAD_GATEWAY,
  });
