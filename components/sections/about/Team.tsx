import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { team } from "@/content/about";
import { hasImage } from "@/lib/images";

export function Team() {
  return (
    <section aria-labelledby="team-title" className="bg-white py-section">
      <div className="container">
        <SectionHeading id="team-title" eyebrow={team.eyebrow} title={team.title} text={team.text} />
        {hasImage(team.groupPhoto) && (
        <Reveal>
          <figure className="mx-auto max-w-4xl">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[32px] shadow-lift md:rounded-[44px]">
              <SmartImage slug={team.groupPhoto} sizes="(min-width: 1024px) 900px, 100vw" />
            </div>
            <figcaption className="mt-4 text-center text-ink-muted">{team.groupCaption}</figcaption>
          </figure>
        </Reveal>
        )}
        {team.members.length > 0 && (
          <Stagger as="ul" className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {team.members.map((m) => (
              <StaggerItem as="li" key={m.name} className="text-center">
                <div className="relative mx-auto aspect-square w-full max-w-56 overflow-hidden rounded-[28px] bg-star-100">
                  {hasImage(m.photo) && <SmartImage slug={m.photo!} sizes="(min-width: 1024px) 220px, 45vw" />}
                </div>
                <p className="mt-3 font-display text-lg font-bold text-ink">{m.name}</p>
                <p className="text-sm text-ink-muted">{m.role}</p>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  );
}
