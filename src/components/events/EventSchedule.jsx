"use client";

import { site } from "@/content/site";
import { useNow } from "@/lib/use-now";
import { NEXT_EVENT_LINE, applicationsOpen, listPublicEvents, partitionEvents } from "@/data/publicEvents";

const EVENTS = listPublicEvents();
const FEATURED_ID = "honors-fund-150k-2026";
const grid = "grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3";

/**
 * Upcoming first, then recent. The split is the visitor's clock, checked
 * again each minute, so a deadline flips on a static deploy.
 * Every card is the same text stack: date, title, place, a description
 * held to the same number of lines, and an action pinned to the bottom.
 */
export default function EventSchedule() {
  const now = useNow();
  if (now === null) return <div className="min-h-40" aria-hidden="true" />;

  const { upcoming, past } = partitionEvents(EVENTS, now);

  return (
    <div data-events-ready="" className="flex flex-col gap-14">
      {upcoming.length === 0 && <p className="text-lead text-ink">{NEXT_EVENT_LINE}</p>}
      {upcoming.length > 0 && (
        <ul className={grid}>
          {upcoming.map((event) => (
            <EventCard key={event.id} event={event} now={now} featured={event.id === FEATURED_ID} />
          ))}
        </ul>
      )}
      {past.length > 0 && (
        <div className="flex flex-col gap-6">
          <h3 className="font-display text-h3">Recent</h3>
          <ul className={grid}>
            {past.map((event) => (
              <EventCard key={event.id} event={event} now={now} past />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function EventCard({ event, now, featured = false, past = false }) {
  const open = featured && applicationsOpen(event, now);
  const state = past ? "past" : featured ? (open ? "apply" : "final") : "upcoming";
  const where = [event.format, event.location].filter(Boolean).join(" · ");

  return (
    <li data-event-id={event.id} data-state={state} className="flex h-full flex-col overflow-hidden rounded-lg bg-paper ring-1 ring-ink/12">
      <div aria-hidden="true" className="h-[3px] bg-signal" />
      <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
        <p className="text-[0.75rem] font-medium tracking-[0.14em] uppercase text-signal">{event.dateLabel || "\u00a0"}</p>
        <h3 className="line-clamp-2 min-h-[2lh] font-display text-[1.25rem] leading-tight tracking-[-0.02em] text-ink">{event.title}</h3>
        {event.partner && <p className="text-small text-ink">with {event.partner}</p>}
        <p className="min-h-[1.5em] text-small text-ink">{where || "\u00a0"}</p>
        <p className="line-clamp-4 min-h-[4lh] text-small text-slate">{event.description || "\u00a0"}</p>
        <div className="mt-auto flex min-h-11 items-center text-small">
          {featured && open && (
            <a href={event.apply.href} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              {event.apply.label}
              <span className="sr-only"> {site.labels.newTab}</span>
            </a>
          )}
          {featured && !open && <p className="font-medium text-ink">{event.closedNote}</p>}
          {!featured && event.href && (
            <a href={event.href} target="_blank" rel="noopener noreferrer" className="link text-ink">
              {event.linkLabel}
              <span className="sr-only"> {site.labels.newTab}</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
