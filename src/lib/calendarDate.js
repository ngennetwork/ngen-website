/**
 * Calendar dates for event cards and the countdown.
 *
 * `new Date("2027-04-18")` is UTC midnight, which is still April 17 in
 * US time zones. Read the civil date off the string (YYYY-MM-DD, or the
 * date prefix of an ISO instant) and format that day in UTC so the
 * runtime zone cannot move it.
 */

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const RANGE = /^[A-Za-z]+\s+\d{1,2}\s*[–-]\s*\d{1,2},\s*\d{4}$/;

function civilParts(value) {
  const s = String(value).replace(/\u00a0/g, " ").trim();
  const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:$|T)/);
  if (iso) return { y: Number(iso[1]), m: Number(iso[2]), d: Number(iso[3]) };
  const prose = s.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})/);
  if (!prose) return null;
  const month = MONTHS.findIndex((name) => name.toLowerCase() === prose[1].toLowerCase());
  if (month < 0) return null;
  return { y: Number(prose[3]), m: month + 1, d: Number(prose[2]) };
}

function formatParts(parts) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(Date.UTC(parts.y, parts.m - 1, parts.d)));
}

/** "April 18, 2027" for a date-only string, ISO instant, or prose date. Ranges stay as written. */
export function formatEventDate(value) {
  if (value == null || value === "") return "";
  const original = String(value).trim();
  const normalized = original.replace(/\u00a0/g, " ");
  if (RANGE.test(normalized)) return original;
  const parts = civilParts(normalized);
  if (!parts) return original;
  return formatParts(parts);
}

/**
 * The date line on an event card. A same-month range stays as written.
 * A single day is the civil date of startsAt when present, so a midnight
 * instant or a YYYY-MM-DD value cannot render as the previous evening.
 */
export function eventCardDate(event) {
  const label = event?.dateLabel || event?.date || "";
  const normalized = String(label).replace(/\u00a0/g, " ").trim();
  if (RANGE.test(normalized)) return String(label).trim();
  const source = event?.startsAt || label;
  return formatEventDate(source) || String(label).trim();
}

/** Whole calendar days from the viewer's local today until `value`'s civil date. */
export function daysUntilDate(value, now = Date.now()) {
  const parts = civilParts(value);
  if (!parts) return null;
  const target = Date.UTC(parts.y, parts.m - 1, parts.d);
  const todayDate = new Date(now);
  const today = Date.UTC(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate());
  return Math.max(0, Math.round((target - today) / 86_400_000));
}

/**
 * Milliseconds for sorting and the upcoming/past split.
 * A date-only value is that local calendar day (end of day when it is an
 * end bound), not UTC midnight.
 */
export function eventInstantMs(value, { endOfDay = false } = {}) {
  if (value == null || value === "") return NaN;
  const s = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    const parts = civilParts(s);
    if (!parts) return NaN;
    if (endOfDay) return new Date(parts.y, parts.m - 1, parts.d, 23, 59, 59, 999).getTime();
    return new Date(parts.y, parts.m - 1, parts.d).getTime();
  }
  return new Date(s).getTime();
}
