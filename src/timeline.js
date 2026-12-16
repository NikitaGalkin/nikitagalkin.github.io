export function getTimelinePositions(timestamps, now = Date.now()) {
  const dates = timestamps.map((timestamp) => timestamp ?? now);
  const start = Math.min(...dates);
  const span = Math.max(1, Math.max(...dates) - start);

  return dates.map((date) => 100 * (date - start) / span);
}
