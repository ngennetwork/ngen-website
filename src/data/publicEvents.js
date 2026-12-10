import events from "@/data/events.json";
import { conference, home, site } from "@/content/site";
import { eventInstantMs } from "@/lib/calendarDate";

/**
 * What the homepage and /events list.
 *
 * Dated rows come from events.json. endsAt is when a row leaves Upcoming,
 * on the visitor's clock. Fields here are display-only: the conference
 * link. Recent cards do not show a page link. Cards do not take a photo.
 */

const ENRICH = {
  "ivy-league-entrepreneurship-conference-2027": {
    dateLabel: conference.dateLabel,
    href: conference.url,
    linkLabel: home.calendar.card.cta,
    format: conference.format,
  },
};

export const NEXT_EVENT_LINE = "Next event announced soon.";

function easternInstant(label, clock) {
  const t = Date.parse(`${label} ${clock}-05:00`);
  return Number.isNaN(t) ? null : new Date(t).toISOString();
}

function endOfEasternDay(label) {
  return easternInstant(label, "23:59:59");
}

/** A same-month range ("August 4–6, 2026") spans the first morning through the last night. */
function boundsFromLabel(label) {
  const range = String(label).match(/^([A-Za-z]+)\s+(\d{1,2})\s*[–-]\s*(\d{1,2}),\s*(\d{4})$/);
  if (range) {
    const [, month, startDay, endDay, year] = range;
    const startsAt = easternInstant(`${month} ${startDay}, ${year}`, "00:00:00");
    const endsAt = easternInstant(`${month} ${endDay}, ${year}`, "23:59:59");
    if (startsAt && endsAt) return { startsAt, endsAt };
  }
  const endsAt = endOfEasternDay(label);
  return { startsAt: endsAt, endsAt };
}

function normalize(event) {
  if (event.isPlaceholder) return null;
  const extra = ENRICH[event.id] || {};
  const dateLabel = extra.dateLabel || event.date || null;
  const fromLabel = dateLabel ? boundsFromLabel(dateLabel) : { startsAt: null, endsAt: null };
  const endsAt = extra.endsAt || event.endsAt || fromLabel.endsAt;
  const startsAt = extra.startsAt || event.startsAt || fromLabel.startsAt || endsAt;
  const rest = { ...event };
  delete rest.photo;
  delete rest.photoAlt;
  delete rest.photoPosition;
  const href = extra.href || event.href || (event.apply?.href ? null : site.links.luma);
  const linkLabel = extra.linkLabel || (href ? "View event page" : null);
  return { ...rest, ...extra, dateLabel, startsAt, endsAt, href, linkLabel };
}

export function listPublicEvents() {
  return events.map(normalize).filter(Boolean);
}

/** Upcoming soonest-first, then past newest-first. Undated rows stay at the end. */
export function partitionEvents(events, now) {
  const upcoming = [];
  const past = [];
  const undated = [];
  for (const event of events) {
    if (!event.endsAt) {
      undated.push(event);
      continue;
    }
    if (now < eventInstantMs(event.endsAt, { endOfDay: true })) upcoming.push(event);
    else past.push(event);
  }
  upcoming.sort((a, b) => eventInstantMs(a.startsAt) - eventInstantMs(b.startsAt));
  past.sort((a, b) => eventInstantMs(b.startsAt) - eventInstantMs(a.startsAt));
  return { upcoming, past: [...past, ...undated] };
}

export function applicationsOpen(event, now) {
  if (!event.apply?.href) return false;
  if (!event.applicationsCloseAt) return true;
  return now <= eventInstantMs(event.applicationsCloseAt);
}
