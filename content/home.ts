/**
 * Home page copy. Every heading, paragraph and list on the Home page comes from here.
 * Icons are names from components/ui/Icon.tsx.
 */
import { site } from "./site";

export const hero = {
  eyebrow: "Montessori play school & daycare · Alapakkam, Chennai",
  eyebrowShort: "Play school & daycare · Alapakkam",
  headline: "Where little stars rise to the top",
  highlight: "little stars",
  subtext: `${site.motto}. Playgroup to Mont II, daycare until 7 PM, after-school activities and tuition, all in one happy place.`,
  image: "sports-day-march-flag",
  imageCaption: "Sports Day 2026",
  badges: [
    { icon: "badge", label: "ISO 9001:2015 certified" },
    { icon: "users", label: "10:1 teacher ratio" },
  ],
};

export const pillars = {
  eyebrow: "Why Akshara",
  title: "Everything a little learner needs",
  items: [
    {
      icon: "sprout",
      title: "Holistic development",
      text: "Montessori learning in the classroom, plus Yoga, Carnatic vocal, Abacus and Vedic Maths for growing minds and bodies.",
      href: "/programs",
      accent: "leaf",
    },
    {
      icon: "shield",
      title: "Health & safety",
      text: "CCTV monitoring, 24/7 power backup and a 10:1 teacher ratio, so every child is seen and cared for.",
      href: "/about#safety",
      accent: "berry",
    },
    {
      icon: "castle",
      title: "Joyful infrastructure",
      text: "Bright classrooms and a soft-turf play area with slides, tunnels, a play house and a see-saw.",
      href: "/gallery",
      accent: "royal",
    },
  ],
};

/** Stats band. `value` animates from 0; leave value empty to show `display` text as-is. */
export const stats = [
  { value: 10, suffix: ":1", label: "Teacher ratio" },
  { value: undefined, display: "1 – 12", suffix: "", label: "Tuition for classes" },
  { value: 7, suffix: " PM", label: "Daycare open until" },
  { value: undefined, display: "{{TODO}}", suffix: "", label: "{{TODO: Years of trust / happy families}}" },
] as { value?: number; display?: string; suffix: string; label: string }[];

export const programsPreview = {
  eyebrow: "Programs",
  title: "A program for every little step",
  text: "From a child's very first day at school to after-school passions.",
};

/**
 * A day at Akshara. Only the start and end times are confirmed; the order of activities
 * in between is indicative. {{TODO: confirm the daily routine and add times}}
 */
export const dayTimeline = {
  eyebrow: "A day at Akshara",
  title: "Busy little days, happy little faces",
  steps: [
    { time: "9:30 AM", title: "Hello & welcome", text: "Warm greetings at the gate and a calm start to the day.", icon: "sun", image: "" },
    { time: "", title: "Circle time", text: "Rhymes, greetings and sharing stories together.", icon: "smile", image: "onam-pookalam" },
    { time: "", title: "Montessori work", text: "Hands-on activities that build focus and independence.", icon: "shapes", image: "classroom-chalkboard-group" },
    { time: "", title: "Yoga & movement", text: "Stretching, balancing and breathing, little bodies on the move.", icon: "activity", image: "outdoor-yoga" },
    { time: "", title: "Outdoor play", text: "Slides, tunnels and see-saws on our soft-turf play area.", icon: "tree", image: "outdoor-play-area" },
    { time: "", title: "Music & stories", text: "Songs, slokas and storytime to wind down.", icon: "music", image: "bhajan-performance" },
    { time: "12:30 / 2 PM", title: "Home time", text: "Playgroup and Nursery go home at 12:30, Mont I and II at 2. Or stay on at daycare until 7 PM.", icon: "home", image: "" },
  ],
};

export const whyUs = {
  eyebrow: "Why parents choose us",
  title: "Peace of mind for parents",
  items: [
    { icon: "cctv", title: "CCTV monitoring", text: "Classrooms and play areas monitored." },
    { icon: "users", title: "10:1 teacher ratio", text: "Small groups, more attention." },
    { icon: "zap", title: "24/7 power backup", text: "Comfortable classrooms, always." },
    { icon: "shapes", title: "Tuition up to Class 12", text: "Classes 1 – 10 CBSE & State Board, Maths up to 12." },
    { icon: "book", title: "CBSE & IGCSE compatible", text: "A syllabus ready for big school." },
    { icon: "badge", title: "ISO 9001:2015 certified", text: "Quality processes you can trust." },
    { icon: "clock", title: "Daycare 9 AM – 7 PM", text: "From age 2, made for working parents." },
    { icon: "wallet", title: "Affordable fees", text: "Quality learning within reach." },
  ],
};

export const galleryTeaser = {
  eyebrow: "Gallery",
  title: "Little moments, big smiles",
  images: [
    "sports-day-march-flag",
    "classroom-chalkboard-group",
    "outdoor-yoga",
    "janmashtami-group",
    "outdoor-play-area",
    "annual-day-hawaiian-dance",
    "field-trip-guindy",
  ],
};

export const testimonialsSection = {
  eyebrow: "Parent love",
  title: "What our parents say",
};

export const eventsSection = {
  eyebrow: "Events",
  upcomingTitle: "Coming up at Akshara",
  recentTitle: "Recent highlights",
};

export const affiliationsSection = {
  title: "Recognitions & affiliations",
};

export const ctaBanner = {
  title: "Admissions open",
  year: site.admissions.year,
  text: "Come see our classrooms and play area, meet our teachers and find the right program for your child.",
  image: "sports-day-pyramid",
};

export const newsletter = {
  eyebrow: "Stay in touch",
  title: "Get to know us better",
  text: "Get occasional updates on admissions, events and celebrations. No spam, ever.",
  success: "You're on the list! We'll be in touch soon.",
};
