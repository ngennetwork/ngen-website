"use client";

import Image from "next/image";
import { site } from "@/content/site";
import { useNow } from "@/lib/use-now";
import { NEXT_EVENT_LINE, applicationsOpen, listPublicEvents, partitionEvents } from "@/data/publicEvents";

const EVENTS = listPublicEvents();
const FEATURED_ID = "honors-fund-150k-2026";

/**
 * Upcoming first, then recent. The split is the visitor's clock, checked
 * again each minute, so a deadline flips on a static deploy.
 */
export default function EventSchedule() {
  const now = useNow();
  if (now === null) return <div className="min-h-40" aria-hidden="true" />;

  const { upcoming, past } = partitionEvents(EVENTS, now);
  const featured = upcoming.find((event) => event.id === FEATURED_ID);
  const rest = upcoming.filter((event) => event.id !== FEATURED_ID);

  return (
    <div data-events-ready="" className="flex flex-col gap-14">
      {upcoming.length === 0 && <p className="text-lead text-ink">{NEXT_EVENT_LINE}</p>}
      {featured && <FeaturedPitch event={featured} now={now} />}
      {rest.length > 0 && (
        <ul className="flex flex-col gap-4">
          {rest.map((event) => (
            <UpcomingRow key={event.id} event={event} />
          ))}
        </ul>
      )}
      {past.length > 0 && (
        <div className="flex flex-col gap-6">
          <h3 className="font-display text-h3">Recent</h3>
          <ul className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((event) => (
              <RecentCard key={event.id} event={event} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function FeaturedPitch({ event, now }) {
  const open = applicationsOpen(event, now);
  const state = open ? "apply" : "final";

  return (
    <article data-event-id={event.id} data-state={state} className="rounded-lg bg-paper p-6 ring-1 ring-ink/12 sm:p-8 lg:p-10">
      <p className="font-display text-[clamp(3.25rem,18vw,6.5rem)] leading-none tracking-[-0.045em]">$150K</p>
      <p className="mt-3 text-[0.8125rem] font-medium tracking-[0.16em] uppercase">{event.partner}</p>
      <h3 className="mt-6 max-w-[22ch] font-display text-[clamp(1.5rem,1.2rem+1vw,2.25rem)] leading-[1.1] tracking-[-0.03em]">{event.title}</h3>
      <p className="mt-4 text-[0.8125rem] font-medium tracking-[0.12em] uppercase text-slate">
        {event.dateLabel}
        {event.location ? ` · ${event.location}` : ""}
      </p>
      {event.description && <p className="mt-3 max-w-[48ch] text-base text-slate">{event.description}</p>}
      {open ? (
        <a href={event.apply.href} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-6">
          {event.apply.label}
          <span className="sr-only"> {site.labels.newTab}</span>
        </a>
      ) : (
        <p className="mt-6 text-base font-medium text-ink">{event.closedNote}</p>
      )}
    </article>
  );
}

function UpcomingRow({ event }) {
  const where = [event.format, event.location].filter(Boolean).join(" · ");

  return (
    <li
      data-event-id={event.id}
      data-state="upcoming"
      className="grid gap-4 rounded-lg bg-paper p-6 ring-1 ring-ink/12 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-8"
    >
      <div className="flex flex-col gap-1.5">
        {event.dateLabel && <p className="text-[0.8125rem] font-medium tracking-[0.12em] uppercase text-slate">{event.dateLabel}</p>}
        <h3 className="font-display text-[clamp(1.35rem,1.1rem+0.6vw,1.75rem)] leading-tight tracking-[-0.02em]">{event.title}</h3>
        {event.description && <p className="max-w-[62ch] text-base text-slate">{event.description}</p>}
        {where && <p className="text-small text-ink">{where}</p>}
      </div>
      {event.href && (
        <a href={event.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost justify-self-start">
          {event.linkLabel}
          <span className="sr-only"> {site.labels.newTab}</span>
        </a>
      )}
    </li>
  );
}

function RecentCard({ event }) {
  return (
    <li data-event-id={event.id} data-state="past" className="flex flex-col overflow-hidden rounded-lg bg-paper ring-1 ring-ink/12">
      {event.photo && (
        <div className="relative aspect-[4/3] bg-ink/5">
          <Image
            src={event.photo}
            alt={event.photoAlt || ""}
            fill
            sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover"
            loading="eager"
            style={event.photoPosition ? { objectPosition: event.photoPosition } : undefined}
          />
        </div>
      )}
      <div className={`flex flex-1 flex-col gap-2 p-5 ${event.photo ? "" : "min-h-full"}`}>
        {event.dateLabel && <p className="text-[0.75rem] font-medium tracking-[0.12em] uppercase text-slate">{event.dateLabel}</p>}
        <h3 className="font-display text-[1.25rem] leading-tight tracking-[-0.02em]">{event.title}</h3>
        {event.location && <p className="text-small text-ink">{event.location}</p>}
        {event.description && <p className="text-small text-slate">{event.description}</p>}
        {event.href && (
          <a href={event.href} target="_blank" rel="noopener noreferrer" className="link mt-1 text-small">
            {event.linkLabel}
            <span className="sr-only"> {site.labels.newTab}</span>
          </a>
        )}
      </div>
    </li>
  );
}
