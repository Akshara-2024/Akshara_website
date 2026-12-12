import { Affiliations } from "@/components/sections/home/Affiliations";
import { CtaBanner } from "@/components/sections/home/CtaBanner";
import { DayTimeline } from "@/components/sections/home/DayTimeline";
import { EventsStrip } from "@/components/sections/home/EventsStrip";
import { GalleryTeaser } from "@/components/sections/home/GalleryTeaser";
import { Hero } from "@/components/sections/home/Hero";
import { Newsletter } from "@/components/sections/home/Newsletter";
import { Pillars } from "@/components/sections/home/Pillars";
import { ProgramsPreview } from "@/components/sections/home/ProgramsPreview";
import { StatsBand } from "@/components/sections/home/StatsBand";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { WhyUs } from "@/components/sections/home/WhyUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pillars />
      <StatsBand />
      <ProgramsPreview />
      <DayTimeline />
      <WhyUs />
      <GalleryTeaser />
      <Testimonials />
      <EventsStrip />
      <Affiliations />
      <CtaBanner />
      <Newsletter />
    </>
  );
}
