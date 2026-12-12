import { PopIn, Reveal } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { StarDoodle, Sun } from "@/components/ui/Doodles";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { SmartImage } from "@/components/ui/SmartImage";
import { ctaBanner } from "@/content/home";
import { ctas } from "@/content/navigation";
import { site, telHref, whatsappHref } from "@/content/site";

export function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="py-section">
      <div className="container">
        <Reveal>
          <div data-surface="dark" className="relative grid overflow-hidden rounded-[32px] bg-royal text-white shadow-lift md:grid-cols-[1.15fr_1fr] md:rounded-[44px]">
            <StarDoodle className="pointer-events-none absolute left-6 top-6 size-8 text-star" />
            <Sun className="pointer-events-none absolute -bottom-10 left-[40%] size-32 text-white/[0.07]" />
            <div className="relative z-10 p-7 sm:p-10 md:p-14">
              <p className="inline-flex rounded-full bg-star px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink">{ctaBanner.year}</p>
              <h2 id="cta-title" className="mt-4 font-display text-display-lg font-bold">
                {ctaBanner.title}
              </h2>
              <p className="mt-4 max-w-md text-lead text-white/90">{ctaBanner.text}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <PopIn>
                  <span className="relative inline-flex w-full sm:w-auto">
                    <span aria-hidden className="absolute inset-0 rounded-full bg-star animate-pulse-ring motion-reduce:hidden" />
                    <Button href={ctas.visit.href} variant="star" className="relative w-full sm:w-auto">
                      <Icon name="calendar" className="size-5" />
                      Book a visit
                    </Button>
                  </span>
                </PopIn>
                <PopIn delay={0.08}>
                  <Button href={telHref(site.contact.phones[0].tel)} variant="white" className="w-full sm:w-auto">
                    <Icon name="phone" className="size-5" /> {site.contact.phones[0].label}
                  </Button>
                </PopIn>
                <PopIn delay={0.14} className="hidden md:block">
                  <Button href={whatsappHref()} variant="ghost" className="text-white hover:bg-white/10" ariaLabel="Chat on WhatsApp">
                    <WhatsAppIcon className="size-5" /> WhatsApp
                  </Button>
                </PopIn>
              </div>
            </div>
            <div className="relative min-h-56 md:min-h-full">
              <SmartImage slug={ctaBanner.image} sizes="(min-width: 768px) 45vw, 100vw" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-royal/40 to-transparent md:bg-gradient-to-r md:from-royal md:via-royal/10 md:to-transparent" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
