"use client";

import { site } from "@/content/site";
import { useNow } from "@/lib/use-now";
import { NEXT_EVENT_LINE, applicationsOpen, listPublicEvents, partitionEvents } from "@/data/publicEvents";

const EVENTS = listPublicEvents();

/**
 * Upcoming first, then recent. The split is the visitor's clock, checked
 * again each minute, so a deadline flips on a static deploy.
 */
export default function EventSchedule() {
  const now = useNow();
  if (now === null) return <div className="min-h-40" aria-hidden="true" />;

  const { upcoming, past } = partitionEvents(EVENTS, now);

  return (
    <div data-events-ready="" className="flex flex-col gap-12">
      {upcoming.length > 0 ? (
        <ul className="flex flex-col">
          {upcoming.map((event) => (
            <EventRow key={event.id} event={event} now={now} />
          ))}
        </ul>
      ) : (
        <p className="text-lead text-ink">{NEXT_EVENT_LINE}</p>
      )}

      {past.length > 0 && (
        <div className="flex flex-col gap-6">
          <h3 className="font-display text-h3">Recent</h3>
          <ul className="flex flex-col">
            {past.map((event) => (
              <EventRow key={event.id} event={event} now={now} past />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function EventRow({ event, now, past = false }) {
  const open = !past && applicationsOpen(event, now);
  const closedNote = !past && !open && event.closedNote ? event.closedNote : null;
  const link = !past && event.href ? { href: event.href, label: event.linkLabel } : null;
  const where = [event.format, event.location].filter(Boolean).join(" · ");
  const state = past ? "past" : open ? "apply" : closedNote ? "final" : "upcoming";

  return (
    <li
      data-event-id={event.id}
      data-state={state}
      className="grid gap-4 border-b border-ink/10 py-6 first:pt-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8"
    >
      <div className="flex flex-col gap-1.5">
        {event.dateLabel && <p className="text-small text-slate">{event.dateLabel}</p>}
        <h3 className="font-display text-h3">{event.title}</h3>
        {event.partner && <p className="text-small text-slate">{event.partner}</p>}
        {event.description && <p className="max-w-[62ch] text-base text-slate">{event.description}</p>}
        {where && <p className="text-small text-ink/80">{where}</p>}
        {closedNote && <p className="text-base text-ink">{closedNote}</p>}
      </div>
      {open && (
        <a href={event.apply.href} target="_blank" rel="noopener noreferrer" className="btn btn-ink justify-self-start">
          {event.apply.label}
          <span className="sr-only"> {site.labels.newTab}</span>
        </a>
      )}
      {link && (
        <a href={link.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost justify-self-start">
          {link.label}
          <span className="sr-only"> {site.labels.newTab}</span>
        </a>
      )}
    </li>
  );
}
