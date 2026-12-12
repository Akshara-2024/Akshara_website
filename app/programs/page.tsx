import { ProgramDetail } from "@/components/sections/programs/ProgramDetail";
import { ProgramJumpNav } from "@/components/sections/programs/ProgramJumpNav";
import { CtaBanner } from "@/components/sections/home/CtaBanner";
import { DayTimeline } from "@/components/sections/home/DayTimeline";
import { PageHero } from "@/components/ui/PageHero";
import { programs, programsPage } from "@/content/programs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Programs: Playgroup, Mont I, Mont II, Daycare & After-School",
  description:
    "Montessori Playgroup, Mont I and Mont II (9 AM – 2 PM), daycare until 7 PM and 20 after-school activities at Akshara Academy, Alapakkam, Chennai.",
  path: "/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <PageHero eyebrow={programsPage.hero.eyebrow} title={programsPage.hero.title} text={programsPage.hero.text} />
      <ProgramJumpNav />
      <div className="mt-6">
        {programs.map((p, i) => (
          <ProgramDetail key={p.slug} p={p} index={i} />
        ))}
      </div>
      <DayTimeline />
      <CtaBanner />
    </>
  );
}
