import events from "@/data/events.json";
import { conference, home } from "@/content/site";

/**
 * What the homepage and /events list.
 *
 * Dated rows come from events.json, so a new event with a `date` (and, when
 * the day matters, `endsAt`) shows up without a layout change. The rows
 * below have no date in the repo: they are named only where a caption
 * already names them, with no attendance and no invented day.
 *
 * Not listed, because the repo does not record them: an RTP event on
 * Oct 23 2026, or a San Francisco summit on Oct 10 2026 with a headcount.
 */

const ENRICH = {
  "ivy-league-entrepreneurship-conference-2027": {
    // The public lockup says April 17; noon on the 18th is only so the
    // calendar day survives every time zone. Show the lockup, and keep
    // the event upcoming through the end of that day.
    dateLabel: conference.dateLabel,
    startsAt: "2027-04-17T00:00:00-04:00",
    endsAt: "2027-04-18T00:00:00-04:00",
    href: conference.url,
    linkLabel: home.calendar.card.cta,
    format: conference.format,
    // No photo of the 2027 conference. The file on this record is an earlier panel.
    photo: "",
  },
  "ivy-alumni-2026": {
    photoAlt: "A speaker on stage in front of NGEN’s slide: building the Ivy+ intercollegiate entrepreneurship ecosystem",
    photoPosition: "50% 38%",
  },
  // site.js labels this file as the first conference in New York, not San Francisco.
  "west-coast-conference-2026": {
    photo: "",
  },
};

/** Captions already on the site. No date, so they follow the dated past events. */
const RECORDED = [
  {
    id: "student-founder-summit-sf",
    title: "NGEN Student Founder Summit",
    location: "San Francisco",
    photo: "/startup-challenge/student-founder-summit-sf.jpg",
    photoAlt: "Students gathered in a bright loft with green sofas at the NGEN Student Founder Summit in San Francisco",
  },
  {
    id: "spacetech-conference",
    title: "NGEN Spacetech Conference",
    location: "New York",
    photo: "/startup-challenge/spacetech-workshop.jpg",
    photoAlt: "Three students with NGEN badges looking at a laptop during a workshop at the NGEN Spacetech Conference in New York",
  },
  {
    id: "founder-trek-insight",
    title: "NGEN Founder Trek at Insight Partners, New York",
    photo: "/startup-challenge/founder-trek-insight-partners-close.jpg",
    photoAlt: "Students around a boardroom table at Insight Partners in New York, with the skyline in the windows and a slide reading Invest in the Future of Technology with Insight Partners",
  },
  {
    id: "founder-trek-laconia",
    title: "NGEN Founder Trek visit to Laconia Capital Group",
    photo: "/startup-challenge/founder-trek-laconia-close.jpg",
    photoAlt: "Students listening to the team at Laconia Capital Group during an NGEN Founder Trek visit",
  },
];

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
  return [...events.map(normalize).filter(Boolean), ...RECORDED];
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
