export const GOOGLE_PLACES_BASE_URL = 'https://places.googleapis.com/v1';
export const STATUS_NOT_FOUND = 404;

const MAX_CONCURRENT_REQUESTS = 6;

let activeRequests = 0;
const waitingRequests: (() => void)[] = [];

const acquireSlot = (): Promise<void> =>
  new Promise((resolve) => {
    if (activeRequests < MAX_CONCURRENT_REQUESTS) {
      activeRequests += 1;
      resolve();
      return;
    }
    waitingRequests.push(resolve);
  });

const releaseSlot = () => {
  const next = waitingRequests.shift();

  if (next) {
    next();
    return;
  }
  activeRequests -= 1;
};

export const withRequestSlot = async <T>(
  request: () => Promise<T>,
): Promise<T> => {
  await acquireSlot();

  try {
    return await request();
  } finally {
    releaseSlot();
  }
};

export const getApiKey = (): string => {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (!apiKey) {
    throw new Error('GOOGLE_PLACES_API_KEY is not set.');
  }

  return apiKey;
};

export const fetchJson = async <T>(
  url: string,
  apiKey: string,
  init: RequestInit = {},
): Promise<T | null> => {
  const response = await fetch(url, {
    ...init,
    headers: { ...init.headers, 'X-Goog-Api-Key': apiKey },
  });

  if (response.status === STATUS_NOT_FOUND) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Google Places request failed with ${response.status}.`);
  }

  return response.json() as Promise<T>;
};
