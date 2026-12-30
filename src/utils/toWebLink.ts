const WEB_PROTOCOLS = ['http:', 'https:'];

export const toWebLink = (url: string | null): string | null => {
  if (!url || !URL.canParse(url)) return null;
  return WEB_PROTOCOLS.includes(new URL(url).protocol) ? url : null;
};
