export type Accent = "star" | "royal" | "leaf" | "berry" | "orange";

export interface Program {
  slug: string;
  name: string;
  age: string;
  timings: string;
  summary: string;
  focus: string[];
  accent: Accent;
  /** slug from content/assets-map.ts; leave empty to show an illustration instead */
  image?: string;
  icon: string;
}

/**
 * Programs: Montessori Preschool (Playgroup, Nursery, Mont I, Mont II),
 * Daycare and After-School & Tuition. Ages and timings confirmed by the school (Dec 2026).
 */
export const programs: Program[] = [
  {
    slug: "playgroup",
    name: "Playgroup",
    age: "2 – 2 yrs 11 months",
    timings: "9:30 AM – 12:30 PM",
    summary: "A gentle first step away from home, full of play, rhymes and new friends.",
    focus: ["Settling in with care", "Sensory and motor play", "Rhymes, songs and stories"],
    accent: "star",
    image: "purple-colour-day",
    icon: "blocks",
  },
  {
    slug: "nursery",
    name: "Nursery",
    age: "3 – 3 yrs 11 months",
    timings: "9:30 AM – 12:30 PM",
    summary: "Growing independence through hands-on play, early sounds and lots of conversation.",
    focus: ["Early sounds and letters", "Fine-motor and pre-writing work", "Play, music and movement"],
    accent: "orange",
    image: "nursery-classroom-tables",
    icon: "sprout",
  },
  {
    slug: "mont-1",
    name: "Mont I",
    age: "4 – 4 yrs 11 months",
    timings: "9:30 AM – 2:00 PM",
    summary: "Hands-on Montessori work that builds focus, independence and early language.",
    focus: ["Practical life skills", "Phonics and early sounds", "Number sense with Montessori material"],
    accent: "royal",
    image: "classroom-chalkboard-group",
    icon: "shapes",
  },
  {
    slug: "mont-2",
    name: "Mont II",
    age: "5 – 5 yrs 11 months",
    timings: "9:30 AM – 2:00 PM",
    summary: "Confident readers and thinkers, ready for big school. Syllabus compatible with CBSE & IGCSE.",
    focus: ["Reading and writing readiness", "Maths foundations", "Confidence on stage"],
    accent: "leaf",
    image: "classroom-chalkboard-group-2",
    icon: "book",
  },
  {
    slug: "daycare",
    name: "Daycare",
    age: "From 2 years",
    timings: "9:00 AM – 7:00 PM",
    summary: "A safe, caring full day for working parents, under CCTV monitoring.",
    focus: ["Safe, CCTV-monitored care", "Supervised indoor and outdoor play", "{{TODO: meals / nap routine}}"],
    accent: "berry",
    icon: "home",
  },
  {
    slug: "after-school",
    name: "After-School & Tuition",
    age: "School children · tuition for Classes 1 – 12",
    timings: "{{TODO: batch timings}}",
    summary: "Yoga, Carnatic vocal, Abacus, Vedic Maths and Hindi, plus tuition for Classes 1 – 10 and special Maths tuition up to Class 12.",
    focus: ["Tuition for Classes 1 – 10, CBSE & State Board", "Special Maths tuition for Classes 6 – 12", "Yoga, Carnatic vocal, Abacus, Vedic Maths, Hindi"],
    accent: "leaf",
    image: "bhajan-performance",
    icon: "music",
  },
];

/** Activities and tuition, as confirmed by the school (Dec 2026) */
export const afterSchoolActivities = [
  "Yoga", "Carnatic Vocal", "Abacus", "Vedic Maths", "Hindi Tuition",
  "Tuition: Classes 1 – 10 (CBSE & State Board)", "Special Maths Tuition: Classes 6 – 12",
];

export const programsPage = {
  hero: {
    eyebrow: "Programs",
    title: "A program for every little step",
    text: "Montessori Preschool from Playgroup to Mont II, Daycare from 9 AM to 7 PM, and after-school activities and tuition, all at one address in Alapakkam.",
  },
  routineTitle: "A typical day",
  activitiesTitle: "Activities & tuition",
};

/**
 * Routine shown on preschool program cards; home time comes from the class's own timings.
 * {{TODO: confirm the order of activities}}
 */
export const preschoolRoutine = (p: Program) => [
  { time: "9:30 AM", title: "Hello & welcome" },
  { time: "", title: "Circle time" },
  { time: "", title: "Montessori work" },
  { time: "", title: "Yoga & movement" },
  { time: "", title: "Outdoor play" },
  { time: "", title: "Music & stories" },
  { time: p.timings.split("–")[1]?.trim() ?? "", title: "Home time, or stay on at daycare" },
];

export const daycareRoutine = [
  { time: "9:00 AM", title: "Daycare opens" },
  { time: "", title: "Preschoolers can join daycare after class" },
  { time: "", title: "{{TODO: daycare routine, e.g. lunch, rest, play}}" },
  { time: "7:00 PM", title: "Last pick-up" },
];
