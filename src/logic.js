export function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
export function tabDestination(index, count, key, rtl = false) {
  if (!Number.isInteger(count) || count < 1 || !Number.isInteger(index) || index < 0 || index >= count) return null;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  if (key === 'ArrowRight') return (index + (rtl ? -1 : 1) + count) % count;
  if (key === 'ArrowLeft') return (index + (rtl ? 1 : -1) + count) % count;
  return null;
}
