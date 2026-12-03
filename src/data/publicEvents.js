import events from "@/data/events.json";
import { conference, home, site } from "@/content/site";

/**
 * What the homepage and /events list.
 *
 * Dated rows come from events.json. endsAt is when a row leaves Upcoming,
 * on the visitor's clock. Fields here are display-only: the conference
 * link and the one Luma event link. Cards do not take a photo.
 */

const ENRICH = {
  "ivy-league-entrepreneurship-conference-2027": {
    dateLabel: conference.dateLabel,
    href: conference.url,
    linkLabel: home.calendar.card.cta,
    format: conference.format,
  },
  "rtp-student-entrepreneurship-conference-2026": {
    linkLabel: "Luma",
  },
};

export const NEXT_EVENT_LINE = "Next event announced soon.";

function endOfEasternDay(label) {
  const t = Date.parse(`${label} 23:59:59-05:00`);
  return Number.isNaN(t) ? null : new Date(t).toISOString();
}

function normalize(event) {
  if (event.isPlaceholder) return null;
  const extra = ENRICH[event.id] || {};
  const dateLabel = extra.dateLabel || event.date || null;
  const endsAt = extra.endsAt || event.endsAt || (dateLabel ? endOfEasternDay(dateLabel) : null);
  const startsAt = extra.startsAt || event.startsAt || endsAt;
  const rest = { ...event };
  delete rest.photo;
  delete rest.photoAlt;
  delete rest.photoPosition;
  const href = extra.href || event.href || (event.apply?.href ? null : site.links.luma);
  const linkLabel = extra.linkLabel || (href ? "Luma" : null);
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
    if (now < new Date(event.endsAt).getTime()) upcoming.push(event);
    else past.push(event);
  }
  upcoming.sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
  past.sort((a, b) => new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime());
  return { upcoming, past: [...past, ...undated] };
}

export function applicationsOpen(event, now) {
  if (!event.apply?.href) return false;
  if (!event.applicationsCloseAt) return true;
  return now <= new Date(event.applicationsCloseAt).getTime();
}
