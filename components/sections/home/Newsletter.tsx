import { Reveal } from "@/components/motion";
import { Cloud, StarDoodle } from "@/components/ui/Doodles";
import { newsletter } from "@/content/home";
import { NewsletterForm } from "./NewsletterForm";

export function Newsletter() {
  return (
    <section aria-labelledby="newsletter-title" className="pb-section">
      <div className="container">
        <Reveal>
          <div data-surface="dark" className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-10 text-white sm:px-10 md:rounded-[44px] md:px-14 md:py-14">
            <Cloud className="pointer-events-none absolute -right-6 -top-4 w-40 text-white/[0.06]" />
            <StarDoodle className="pointer-events-none absolute bottom-6 right-10 size-10 text-star/80" />
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-star">{newsletter.eyebrow}</p>
                <h2 id="newsletter-title" className="mt-2 font-display text-display-lg font-bold">
                  {newsletter.title}
                </h2>
                <p className="mt-3 max-w-md text-white/80">{newsletter.text}</p>
              </div>
              <NewsletterForm successText={newsletter.success} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
