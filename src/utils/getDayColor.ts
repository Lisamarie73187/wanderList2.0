const PROBE_CLASS = 'map-color-probe';

export const getDayColor = (colorIndex: number): string => {
  const probe = document.createElement('span');

  probe.className = PROBE_CLASS;
  probe.dataset.dayColor = String(colorIndex);
  document.body.append(probe);

  const { color } = getComputedStyle(probe);

  probe.remove();

  return color;
};
