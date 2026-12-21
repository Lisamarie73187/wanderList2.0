export interface GeocodeFeature {
  properties?: { name?: string; place_formatted?: string };
}

export const formatAreaName = (features: GeocodeFeature[]): string | null => {
  const names = features
    .map((feature) => feature.properties?.name)
    .filter((name): name is string => Boolean(name));

  if (names.length === 0) {
    return null;
  }

  const country = features.at(-1)?.properties?.place_formatted;

  return country ? `${names.join(', ')}, ${country}` : names.join(', ');
};
