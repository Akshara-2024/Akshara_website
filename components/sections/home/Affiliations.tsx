import Image from "next/image";
import { Marquee } from "@/components/motion";
import { affiliations } from "@/content/affiliations";
import { affiliationsSection } from "@/content/home";

/** Hidden until logos are added in content/affiliations.ts */
export function Affiliations() {
  if (affiliations.length === 0) return null;
  return (
    <section aria-label={affiliationsSection.title} className="bg-white py-12">
      <div className="container">
        <h2 className="mb-8 text-center font-display text-lg font-bold text-ink-muted">{affiliationsSection.title}</h2>
        <Marquee>
          {affiliations.map((a) => (
            <Image key={a.name} src={a.logo} alt={a.name} width={a.width} height={a.height} className="h-14 w-auto object-contain grayscale transition hover:grayscale-0" />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
