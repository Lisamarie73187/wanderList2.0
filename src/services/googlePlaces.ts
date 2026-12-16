const BASE_URL = 'https://places.googleapis.com/v1';
const PHOTO_MAX_WIDTH_PX = 800;
const MAX_CONCURRENT_REQUESTS = 6;
const STATUS_NOT_FOUND = 404;

interface PlacePhotos {
  photos?: { name: string }[];
}

interface PhotoMedia {
  photoUri?: string;
}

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

const getApiKey = (): string => {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (!apiKey) {
    throw new Error('GOOGLE_PLACES_API_KEY is not set.');
  }

  return apiKey;
};

const fetchJson = async <T>(url: string, apiKey: string): Promise<T | null> => {
  const response = await fetch(url, { headers: { 'X-Goog-Api-Key': apiKey } });

  if (response.status === STATUS_NOT_FOUND) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Google Places request failed with ${response.status}.`);
  }

  return response.json() as Promise<T>;
};

const lookUpPhotoUri = async (
  googlePlaceId: string,
): Promise<string | null> => {
  const apiKey = getApiKey();
  const place = await fetchJson<PlacePhotos>(
    `${BASE_URL}/places/${googlePlaceId}?fields=photos`,
    apiKey,
  );
  const photoName = place?.photos?.[0]?.name;

  if (!photoName) {
    return null;
  }

  const media = await fetchJson<PhotoMedia>(
    `${BASE_URL}/${photoName}/media?maxWidthPx=${PHOTO_MAX_WIDTH_PX}&skipHttpRedirect=true`,
    apiKey,
  );

  return media?.photoUri ?? null;
};

export const getPhotoUri = async (
  googlePlaceId: string,
): Promise<string | null> => {
  await acquireSlot();

  try {
    return await lookUpPhotoUri(googlePlaceId);
  } finally {
    releaseSlot();
  }
};
