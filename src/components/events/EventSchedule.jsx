"use client";

import Image from "next/image";
import Logo from "@/components/brand/Logo";
import { site } from "@/content/site";
import { useNow } from "@/lib/use-now";
import { NEXT_EVENT_LINE, applicationsOpen, listPublicEvents, partitionEvents } from "@/data/publicEvents";

const EVENTS = listPublicEvents();
const FEATURED_ID = "honors-fund-150k-2026";

/**
 * Upcoming first, then recent. The split is the visitor's clock, checked
 * again each minute, so a deadline flips on a static deploy.
 * Every card is the same stack: a 4:3 media area, then date, title,
 * location, a description held to the same number of lines, and an action
 * pinned to the bottom.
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
      {(featured || rest.length > 0) && (
        <div className="flex flex-col gap-4">
          {featured && <UpcomingCard event={featured} now={now} featured />}
          {rest.map((event) => (
            <UpcomingCard key={event.id} event={event} />
          ))}
        </div>
      )}
      {past.length > 0 && (
        <div className="flex flex-col gap-6">
          <h3 className="font-display text-h3">Recent</h3>
          <ul className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((event) => (
              <RecentCard key={event.id} event={event} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function UpcomingCard({ event, now, featured = false }) {
  const open = featured && applicationsOpen(event, now);
  const state = featured ? (open ? "apply" : "final") : "upcoming";
  const where = [event.format, event.location].filter(Boolean).join(" · ");

  return (
    <article data-event-id={event.id} data-state={state} className="grid overflow-hidden rounded-lg bg-paper ring-1 ring-ink/12 md:grid-cols-2">
      <CardMedia event={event} featured={featured} className="md:h-full" />
      <div className="flex flex-col gap-2 p-6 sm:p-8">
        <p className="text-[0.8125rem] font-medium tracking-[0.12em] uppercase text-slate">{event.dateLabel || "\u00a0"}</p>
        <h3 className="font-display text-[clamp(1.35rem,1.1rem+0.6vw,1.75rem)] leading-tight tracking-[-0.02em]">{event.title}</h3>
        <p className="text-small text-ink">{where || "\u00a0"}</p>
        {event.description && <p className="max-w-[48ch] text-base text-slate">{event.description}</p>}
        <div className="mt-auto pt-4">
          {featured && open && (
            <a href={event.apply.href} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              {event.apply.label}
              <span className="sr-only"> {site.labels.newTab}</span>
            </a>
          )}
          {featured && !open && <p className="text-base font-medium text-ink">{event.closedNote}</p>}
          {!featured && event.href && (
            <a href={event.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              {event.linkLabel}
              <span className="sr-only"> {site.labels.newTab}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function RecentCard({ event }) {
  return (
    <li data-event-id={event.id} data-state="past" className="flex h-full flex-col overflow-hidden rounded-lg bg-paper ring-1 ring-ink/12">
      <CardMedia event={event} />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-[0.75rem] font-medium tracking-[0.12em] uppercase text-slate">{event.dateLabel || "\u00a0"}</p>
        <h3 className="line-clamp-2 min-h-[2lh] font-display text-[1.25rem] leading-tight tracking-[-0.02em]">{event.title}</h3>
        <p className="min-h-[1.5em] text-small text-ink">{event.location || "\u00a0"}</p>
        <p className="line-clamp-4 min-h-[4lh] text-small text-slate">{event.description || "\u00a0"}</p>
        <div className="mt-auto flex h-6 items-center text-small">
          {event.href && (
            <a href={event.href} target="_blank" rel="noopener noreferrer" className="link">
              {event.linkLabel}
              <span className="sr-only"> {site.labels.newTab}</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

function CardMedia({ event, featured = false, className = "" }) {
  return (
    <div className={`relative aspect-[4/3] bg-[#050e26] ${className}`}>
      {event.photo ? (
        <Image
          src={event.photo}
          alt={event.photoAlt || ""}
          fill
          sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover"
          loading="eager"
          style={event.photoPosition ? { objectPosition: event.photoPosition } : undefined}
        />
      ) : featured ? (
        <div className="absolute inset-0 flex flex-col items-start justify-center px-6 text-white sm:px-8">
          <p className="font-display text-[clamp(3.25rem,7vw,5.75rem)] leading-none tracking-[-0.045em]">$150K</p>
          {event.partner && <p className="mt-3 text-[0.8125rem] font-medium tracking-[0.16em] uppercase">{event.partner}</p>}
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <Logo shape="mark" tone="light" className="h-14 sm:h-16" />
        </div>
      )}
    </div>
  );
}
