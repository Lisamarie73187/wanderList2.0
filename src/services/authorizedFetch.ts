import { getAccessToken } from './auth.ts';

export const authorizedFetch = async (
  url: string,
  init: RequestInit = {},
): Promise<Response> => {
  const accessToken = await getAccessToken();
  const headers = new Headers(init.headers);

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  return fetch(url, { ...init, headers });
};
