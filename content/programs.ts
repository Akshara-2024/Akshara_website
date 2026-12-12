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
 * Programs as shown on the school banner: Montessori Preschool (Playgroup to Mont II),
 * Daycare and After-School Activities.
 */
export const programs: Program[] = [
  {
    slug: "playgroup",
    name: "Playgroup",
    age: "{{TODO: age range, e.g. 1.5 – 2.5 yrs}}",
    timings: "9:00 AM – 2:00 PM",
    summary: "A gentle first step away from home, full of play, rhymes and new friends.",
    focus: ["Settling in with care", "Sensory and motor play", "Rhymes, songs and stories"],
    accent: "star",
    image: "nursery-classroom-tables",
    icon: "blocks",
  },
  {
    slug: "mont-1",
    name: "Mont I",
    age: "{{TODO: age range}}",
    timings: "9:00 AM – 2:00 PM",
    summary: "Hands-on Montessori work that builds focus, independence and early language.",
    focus: ["Practical life skills", "Phonics and early sounds", "Number sense with Montessori material"],
    accent: "royal",
    image: "classroom-chalkboard-group",
    icon: "shapes",
  },
  {
    slug: "mont-2",
    name: "Mont II",
    age: "{{TODO: age range}}",
    timings: "9:00 AM – 2:00 PM",
    summary: "Confident readers and thinkers, ready for big school. Syllabus compatible with CBSE & IGCSE.",
    focus: ["Reading and writing readiness", "Maths foundations", "Confidence on stage"],
    accent: "leaf",
    image: "classroom-chalkboard-group-2",
    icon: "book",
  },
  {
    slug: "daycare",
    name: "Daycare",
    age: "{{TODO: age range}}",
    timings: "Until 7:00 PM",
    summary: "A safe, caring afternoon for working parents, under CCTV monitoring.",
    focus: ["Safe, CCTV-monitored care", "Supervised indoor and outdoor play", "{{TODO: meals / nap routine}}"],
    accent: "berry",
    icon: "home",
  },
  {
    slug: "after-school",
    name: "After-School Activities",
    age: "{{TODO: age range}}",
    timings: "{{TODO: batch timings}}",
    summary: "20 activities from Abacus and Chess to Silambam and Bhajan, all in one place.",
    focus: ["Abacus, Vedic Maths, Chess", "Dance, Vocal, Instruments", "Yoga, Karate, Silambam"],
    accent: "orange",
    image: "bhajan-performance",
    icon: "music",
  },
];

/** Full list from the school banner */
export const afterSchoolActivities = [
  "Abacus", "Vedic Maths", "Phonics", "Spoken English", "Grammar", "Drawing",
  "Hindi Tuition", "Prachar Sabha", "Tuition", "Chess", "Classical Dance", "Western Dance",
  "Vocal", "Instruments", "Zumba", "Yoga", "Karate", "Silambam", "Sloka", "Bhajan",
];

export const programsPage = {
  hero: {
    eyebrow: "Programs",
    title: "A program for every little step",
    text: "Montessori Preschool from Playgroup to Mont II, Daycare until 7 PM, and After-School Activities, all at one address in Alapakkam.",
  },
  routineTitle: "A typical day",
  activitiesTitle: "Activities on offer",
};

/** Routine shown on preschool program cards. {{TODO: confirm order and add times}} */
export const preschoolRoutine = [
  { time: "9:00 AM", title: "Hello & welcome" },
  { time: "", title: "Circle time" },
  { time: "", title: "Montessori work" },
  { time: "", title: "Yoga & movement" },
  { time: "", title: "Outdoor play" },
  { time: "", title: "Music & stories" },
  { time: "2:00 PM", title: "Home time" },
];

export const daycareRoutine = [
  { time: "2:00 PM", title: "Daycare begins after class" },
  { time: "", title: "{{TODO: daycare routine, e.g. lunch, rest, play}}" },
  { time: "Until 7:00 PM", title: "Pick-up" },
];
