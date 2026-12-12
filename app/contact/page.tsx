import { PopIn, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { EnquiryForm } from "@/components/sections/contact/EnquiryForm";
import { MapEmbed } from "@/components/sections/contact/MapEmbed";
import { Button } from "@/components/ui/Button";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { SmartImage } from "@/components/ui/SmartImage";
import { contactHero, enquiryForm, visitInfo } from "@/content/contact";
import { fullAddress, isTodo, site, telHref, whatsappHref } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact & Admissions",
  description: `Enquire about admissions at Akshara Academy play school & daycare, ${fullAddress()}. Call ${site.contact.phones[0].label} or WhatsApp us.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow={contactHero.eyebrow} title={contactHero.title} text={contactHero.text} />

      <section aria-label="Enquiry form and contact details" className="pb-section">
        <div className="container grid items-start gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <Reveal>
            <div id="enquire" className="scroll-mt-24 rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-ink/5 sm:p-8 md:rounded-[44px] md:p-10">
              <h2 className="font-display text-display-md font-bold text-ink">{enquiryForm.title}</h2>
              <p className="mb-7 mt-2 text-ink-soft">{enquiryForm.text}</p>
              <EnquiryForm />
            </div>
          </Reveal>

          <div className="grid gap-6">
            <Stagger className="grid gap-3">
              <StaggerItem pop>
                <Button href={telHref(site.contact.phones[0].tel)} variant="primary" className="w-full text-lg">
                  <Icon name="phone" className="size-5" /> Call {site.contact.phones[0].label}
                </Button>
              </StaggerItem>
              <StaggerItem pop>
                <Button href={whatsappHref()} variant="secondary" className="w-full text-lg">
                  <WhatsAppIcon className="size-5 text-[#128C4A]" /> WhatsApp us
                </Button>
              </StaggerItem>
              <StaggerItem pop>
                <Button href={telHref(site.contact.phones[1].tel)} variant="secondary" className="w-full">
                  <Icon name="phone" className="size-5 text-royal" /> Also: {site.contact.phones[1].label}
                </Button>
              </StaggerItem>
            </Stagger>

            <Reveal>
              <div className="rounded-card bg-white p-6 shadow-soft ring-1 ring-ink/5">
                <h2 className="font-display text-xl font-bold text-ink">Timings</h2>
                <dl className="mt-3 space-y-2">
                  {[site.hours.school, site.hours.daycare].map((h) => (
                    <div key={h.label} className="flex justify-between gap-4 border-b border-ink/5 pb-2 last:border-0">
                      <dt className="font-semibold text-ink-soft">{h.label}</dt>
                      <dd className="font-bold text-ink">{h.display}</dd>
                    </div>
                  ))}
                  {!isTodo(site.hours.days) && <p className="pt-1 text-sm text-ink-muted">{site.hours.days}</p>}
                </dl>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-card bg-white p-6 shadow-soft ring-1 ring-ink/5">
                <h2 className="font-display text-xl font-bold text-ink">Address</h2>
                <address className="mt-3 not-italic text-ink-soft">
                  {site.fullName}
                  <br />
                  {site.address.line1}, {site.address.area}
                  <br />
                  {site.address.city} – {site.address.postalCode}
                </address>
                <a href={`mailto:${site.contact.email}`} className="mt-4 inline-flex min-h-11 items-center gap-2 break-all font-bold text-royal">
                  <Icon name="mail" className="size-5 shrink-0" /> {site.contact.email}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="visit-title" className="bg-white py-section">
        <div className="container grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <h2 id="visit-title" className="font-display text-display-lg font-bold text-ink">
              {visitInfo.title}
            </h2>
            <p className="mt-3 text-lead text-ink-soft">{visitInfo.text}</p>
            <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-[28px] shadow-soft">
              <SmartImage slug="school-entrance" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          </Reveal>
          <PopIn>
            <MapEmbed />
          </PopIn>
        </div>
      </section>
    </>
  );
}
