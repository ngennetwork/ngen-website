import { home, site } from "@/content/site";
import Section from "@/components/layout/Section";
import ExternalLink from "@/components/ui/ExternalLink";
import EventSchedule from "@/components/events/EventSchedule";

const { calendar } = home;

/**
 * What's next, then what just happened. The list is the visitor's clock,
 * so an empty upcoming state is one line rather than a blank calendar.
 * The Luma follow link stays.
 */
export default function Upcoming() {
  return (
    <Section
      id="calendar-title"
      tone="fog"
      fill
      title={calendar.title}
      intro={calendar.body}
      action={
        <ExternalLink href={site.links.luma} className="link text-base">
          {calendar.follow}
        </ExternalLink>
      }
    >
      <div id="events">
        <EventSchedule />
      </div>
    </Section>
  );
}
