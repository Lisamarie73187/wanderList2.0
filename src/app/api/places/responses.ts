import { GoogleApiError } from '../../../services/googleApi.ts';

const NO_STORE = 'no-store';
const STATUS_BAD_REQUEST = 400;
const STATUS_NOT_FOUND = 404;
const STATUS_INTERNAL_ERROR = 500;
const STATUS_BAD_GATEWAY = 502;

export const badRequest = () =>
  new Response(null, { status: STATUS_BAD_REQUEST });

export const notFound = () => new Response(null, { status: STATUS_NOT_FOUND });

export const jsonNoStore = (body: unknown) =>
  Response.json(body, { headers: { 'Cache-Control': NO_STORE } });

export const errorResponse = (error: unknown) =>
  new Response(null, {
    status:
      error instanceof GoogleApiError && error.kind === 'config'
        ? STATUS_INTERNAL_ERROR
        : STATUS_BAD_GATEWAY,
  });
