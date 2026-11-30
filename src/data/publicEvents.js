import events from "@/data/events.json";
import { conference, home } from "@/content/site";

/**
 * What the homepage and /events list.
 *
 * Dated rows come from events.json. endsAt is when a row leaves Upcoming,
 * on the visitor's clock. Fields here are display-only: the conference
 * link, photo alts, and the one Luma event link.
 */

const ENRICH = {
  "honors-fund-150k-2026": {
    photoAlt: "A speaker pointing at a slide while students watch at an NGEN pitch competition",
  },
  "ivy-league-entrepreneurship-conference-2027": {
    dateLabel: conference.dateLabel,
    href: conference.url,
    linkLabel: home.calendar.card.cta,
    format: conference.format,
    photoAlt: "Students and guests gathered in front of a Trailblazers Conference screen at an NGEN conference",
  },
  "founder-trek-nyc-2026": {
    photoAlt: "People seated around a conference table during the NGEN NYC Founder Trek",
  },
  "spacetech-conference-2026": {
    photoAlt: "An audience facing a stage at the NGEN Spacetech Conference",
  },
  "rtp-student-entrepreneurship-conference-2026": {
    linkLabel: "Luma",
    photoAlt: "Students posing in front of an NGEN screen at the NGEN RTP Student Founder Conference",
  },
  "student-founder-summit-sf-2026": {
    photoAlt: "Students gathered under a screen reading NGEN Student Founder Summit at the NGEN SF Student Founder Summit",
  },
  "founder-trek-laconia-2026": {
    photoAlt: "Students listening to the team at Laconia Capital Group during the NGEN NYC Founder Trek",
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
  const photo = Object.prototype.hasOwnProperty.call(extra, "photo") ? extra.photo : event.photo;
  return { ...event, ...extra, dateLabel, startsAt, endsAt, photo: photo || null };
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
