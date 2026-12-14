"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { useNow } from "@/lib/use-now";
import { eventCardDate } from "@/lib/calendarDate";
import { NEXT_EVENT_LINE, applicationsOpen, listPublicEvents, partitionEvents } from "@/data/publicEvents";

const EVENTS = listPublicEvents();
const FEATURED_ID = "honors-fund-150k-2026";
const MOBILE_PREVIEW = 4;
const grid = "grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3";

/**
 * Upcoming first, then recent. The split is the visitor's clock, checked
 * again each minute, so a deadline flips on a static deploy.
 * Every card is the same text stack: date, title, place, and a description.
 * The location sits on the same gap under the title. A row shares one
 * height, and the padding below the last line matches the padding above
 * the date. Upcoming cards keep their action.
 */
export default function EventSchedule() {
  const now = useNow();
  const [showAll, setShowAll] = useState(false);
  if (now === null) return <div className="min-h-40" aria-hidden="true" />;

  const { upcoming, past } = partitionEvents(EVENTS, now);
  const collapsed = !showAll && past.length > MOBILE_PREVIEW;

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
          <h3 className="font-display text-h3">2026 in review</h3>
          <ul className={grid}>
            {past.map((event, index) => (
              <EventCard
                key={event.id}
                event={event}
                now={now}
                past
                className={collapsed && index >= MOBILE_PREVIEW ? "max-sm:hidden" : ""}
              />
            ))}
          </ul>
          {collapsed && (
            <button
              type="button"
              className="self-start text-small text-ink underline decoration-ink/40 underline-offset-4 sm:hidden"
              onClick={() => setShowAll(true)}
            >
              Show all
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function EventCard({ event, now, featured = false, past = false, className = "" }) {
  const open = featured && applicationsOpen(event, now);
  const state = past ? "past" : featured ? (open ? "apply" : "final") : "upcoming";
  const where = event.location;
  const showAction = !past && ((featured && open) || (featured && !open) || (!featured && event.href));

  return (
    <li data-event-id={event.id} data-state={state} className={`flex h-full flex-col overflow-hidden rounded-lg bg-paper ring-1 ring-ink/12 ${className}`}>
      <div aria-hidden="true" className="h-[3px] shrink-0 bg-signal" />
      <div className="grid flex-1 content-start gap-2 p-5 sm:p-6">
        <p className="m-0 text-[0.75rem] font-medium leading-normal tracking-[0.14em] uppercase text-signal">{eventCardDate(event) || "\u00a0"}</p>
        <h3 className="m-0 font-display text-[1.25rem] leading-tight tracking-[-0.02em] text-ink">{event.title}</h3>
        <p className="m-0 text-small leading-normal text-ink">{where || "\u00a0"}</p>
        <p className="m-0 text-small leading-normal text-slate">{event.description}</p>
        {showAction && (
          <div className="text-small">
            {featured && open && (
              <a href={event.apply.href} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                {event.apply.label}
                <span className="sr-only"> {site.labels.newTab}</span>
              </a>
            )}
            {featured && !open && <p className="m-0 font-medium text-ink">{event.closedNote}</p>}
            {!featured && event.href && (
              <a href={event.href} target="_blank" rel="noopener noreferrer" className="link text-ink">
                {event.linkLabel}
                <span className="sr-only"> {site.labels.newTab}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
