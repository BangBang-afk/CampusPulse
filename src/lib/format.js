const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Formats an ISO date (YYYY-MM-DD) as "Sat, Dec 5, 2026".
 * Falls back to the raw value when the input is not a valid date.
 */
export function formatEventDate(isoDate) {
  if (!isoDate) return 'Date to be announced';
  const parts = String(isoDate).split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return String(isoDate);
  const [year, month, day] = parts;
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(dt.getTime())) return String(isoDate);
  return `${WEEKDAYS[dt.getUTCDay()]}, ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}, ${dt.getUTCFullYear()}`;
}

/** "12 of 60 seats left", clamped so the count never goes negative. */
export function seatsLeftLabel(event) {
  const total = Math.max(1, Number(event?.totalSeats) || 1);
  const left = Math.max(0, Number(event?.seatsLeft ?? total));
  return `${left} of ${total} seats left`;
}

/** Percentage of seats already taken, 0-100. */
export function filledPercent(event) {
  const total = Math.max(1, Number(event?.totalSeats) || 1);
  const left = Math.max(0, Number(event?.seatsLeft ?? total));
  return Math.min(100, Math.round(((total - left) / total) * 100));
}

/** Number of events scheduled in a venue. */
export function countVenueEvents(events, venueName) {
  return events.filter((ev) => ev.venue === venueName).length;
}

export function pluralize(count, singular, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}
