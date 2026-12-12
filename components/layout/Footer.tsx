import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { ctas, mainNav } from "@/content/navigation";
import { programs } from "@/content/programs";
import { fullAddress, site, telHref, whatsappHref } from "@/content/site";

const socialLabels = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube" } as const;

export function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => !!url) as [keyof typeof socialLabels, string][];
  const year = new Date().getFullYear();
  return (
    <footer data-surface="dark" className="relative mt-8 text-white">
      <WaveDivider className="text-ink" />
      <div className="bg-ink pb-28 pt-10 md:pb-12">
        <div className="container grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Logo onDark size={56} />
            <p className="mt-5 max-w-sm text-white/80">
              Montessori play school and daycare in {site.address.area}, {site.address.city}. {site.motto}.
            </p>
            <Button href={ctas.visit.href} variant="star" className="mt-6">
              {ctas.visit.label}
            </Button>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-lg font-bold text-star">Quick links</h2>
            <ul className="mt-4 space-y-1">
              {mainNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline inline-flex min-h-11 items-center text-white/85 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-lg font-bold text-star">Programs</h2>
            <ul className="mt-4 space-y-1">
              {programs.map((p) => (
                <li key={p.slug}>
                  <Link href={`/programs#${p.slug}`} className="link-underline inline-flex min-h-11 items-center text-white/85 hover:text-white">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-star">Contact</h2>
            <address className="mt-4 space-y-3 not-italic text-white/85">
              <a href={site.map.link} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                <Icon name="pin" className="mt-1 size-5 shrink-0 text-star" />
                <span>
                  {fullAddress()}
                  <span className="mt-1 block text-sm font-bold text-star">Open in Google Maps →</span>
                </span>
              </a>
              {site.contact.phones.map((p) => (
                <a key={p.tel} href={telHref(p.tel)} className="flex min-h-11 items-center gap-3 hover:text-white">
                  <Icon name="phone" className="size-5 text-star" /> {p.label}
                </a>
              ))}
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 hover:text-white">
                <WhatsAppIcon className="size-5 text-star" /> WhatsApp us
              </a>
              <a href={`mailto:${site.contact.email}`} className="flex min-h-11 items-center gap-3 break-all hover:text-white">
                <Icon name="mail" className="size-5 shrink-0 text-star" /> {site.contact.email}
              </a>
              <p className="flex gap-3">
                <Icon name="clock" className="mt-1 size-5 shrink-0 text-star" />
                <span>
                  {site.hours.school.label}: {site.hours.school.display}
                  <br />
                  {site.hours.daycare.label}: {site.hours.daycare.display}
                </span>
              </p>
            </address>
            {socials.length > 0 && (
              <ul className="mt-5 flex gap-3">
                {socials.map(([k, url]) => (
                  <li key={k}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-4 text-sm font-bold hover:bg-white/20">
                      {socialLabels[k]}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="container mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-white/65 md:flex-row md:justify-between">
          <p>© {year} {site.fullName}. All rights reserved.</p>
          <p>{site.certifications.join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
