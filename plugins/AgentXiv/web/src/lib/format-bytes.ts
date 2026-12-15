export function formatBytes(size: number) {
  const formatter = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 });
  if (size < 1024) return `${formatter.format(size)} B`;
  if (size < 1024 * 1024) return `${formatter.format(size / 1024)} KB`;
  return `${formatter.format(size / (1024 * 1024))} MB`;
}
