import { Approach } from "@/components/sections/about/Approach";
import { FounderNote } from "@/components/sections/about/FounderNote";
import { Safety } from "@/components/sections/about/Safety";
import { Story } from "@/components/sections/about/Story";
import { Team } from "@/components/sections/about/Team";
import { CtaBanner } from "@/components/sections/home/CtaBanner";
import { WhyUs } from "@/components/sections/home/WhyUs";
import { PageHero } from "@/components/ui/PageHero";
import { aboutHero } from "@/content/about";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Akshara Academy is a Montessori play school and daycare in Alapakkam, Chennai, with a 10:1 teacher ratio, CCTV monitoring, after-school activities and tuition.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={aboutHero.eyebrow} title={aboutHero.title} text={aboutHero.text} image={aboutHero.image} />
      <Story />
      <Approach />
      <FounderNote />
      <Team />
      <Safety />
      <WhyUs />
      <CtaBanner />
    </>
  );
}
