import { PopIn, Reveal } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SnapCarousel } from "@/components/ui/SnapCarousel";
import { EventCard } from "@/components/ui/EventCard";
import { eventsSection } from "@/content/home";
import { pastEvents, upcomingEvents } from "@/content/events";
import { ctas } from "@/content/navigation";

export function EventsStrip() {
  const upcoming = upcomingEvents.length > 0;
  const list = (upcoming ? upcomingEvents : pastEvents).slice(0, 3);
  return (
    <section aria-labelledby="events-title" className="overflow-hidden py-section">
      <div className="container">
        <SectionHeading id="events-title" eyebrow={eventsSection.eyebrow} title={upcoming ? eventsSection.upcomingTitle : eventsSection.recentTitle} />
        <Reveal>
          <SnapCarousel label="Events" desktopGrid="md:grid md:grid-cols-3" itemClassName="w-[82%] sm:w-[46%]">
            {list.map((e) => (
              <EventCard key={e.slug} e={e} sizes="(min-width: 768px) 33vw, (min-width: 640px) 46vw, 82vw" />
            ))}
          </SnapCarousel>
        </Reveal>
        <PopIn className="mt-10 flex justify-center">
          <Button href={ctas.events.href} variant="secondary">
            {ctas.events.label}
          </Button>
        </PopIn>
      </div>
    </section>
  );
}
