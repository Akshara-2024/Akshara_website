import { PopIn, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { CtaBanner } from "@/components/sections/home/CtaBanner";
import { Button } from "@/components/ui/Button";
import { EventCard } from "@/components/ui/EventCard";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { eventsPage, pastEvents, upcomingEvents } from "@/content/events";
import { ctas } from "@/content/navigation";
import { whatsappHref } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Events & Celebrations",
  description: "Sports Day, Annual Day, festivals and field trips at Akshara Academy play school in Alapakkam, Chennai. See what's coming up and our recent highlights.",
  path: "/events",
});

const sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export default function EventsPage() {
  return (
    <>
      <PageHero eyebrow={eventsPage.hero.eyebrow} title={eventsPage.hero.title} text={eventsPage.hero.text} />

      <section aria-labelledby="upcoming-title" className="pb-16">
        <div className="container">
          <SectionHeading id="upcoming-title" title={eventsPage.upcomingTitle} />
          {upcomingEvents.length > 0 ? (
            <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((e) => (
                <StaggerItem as="li" key={e.slug}>
                  <EventCard e={e} sizes={sizes} />
                </StaggerItem>
              ))}
            </Stagger>
          ) : (
            <Reveal>
              <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-card bg-white p-8 text-center shadow-soft ring-1 ring-ink/5">
                <span className="grid size-16 place-items-center rounded-2xl bg-star-100 text-star-700">
                  <Icon name="calendar" className="size-8" />
                </span>
                <p className="text-lg text-ink-soft">{eventsPage.upcomingEmpty}</p>
                <PopIn>
                  <Button href={whatsappHref("Hi! Please let me know about upcoming events at Akshara Academy.")} variant="primary">
                    <WhatsAppIcon className="size-5" /> WhatsApp us
                  </Button>
                </PopIn>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section aria-labelledby="past-title" className="bg-white py-section">
        <div className="container">
          <SectionHeading id="past-title" title={eventsPage.pastTitle} />
          <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {pastEvents.map((e) => (
              <StaggerItem as="li" key={e.slug}>
                <EventCard e={e} sizes={sizes} />
              </StaggerItem>
            ))}
          </Stagger>
          <PopIn className="mt-12 flex justify-center">
            <Button href={ctas.gallery.href} variant="secondary">
              {ctas.gallery.label}
            </Button>
          </PopIn>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
