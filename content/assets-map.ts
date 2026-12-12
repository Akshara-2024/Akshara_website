/**
 * Asset map for Akshara Academy.
 *
 * Every file in /assets is listed once here, with:
 *  - `original`: the file name as provided (moved to /assets/originals during processing)
 *  - `slug`: the clean name it will get in /public/images (AVIF/WebP at 480/768/1200/1920w)
 *  - `alt`: alt text describing what the photo shows
 *  - `usedIn`: where it appears on the site
 *  - `objectPosition`: focal point so children's faces stay in frame when cropped
 *  - `galleryCategory`: filter on the Gallery page (null = not shown in gallery)
 *
 * The owner can change `usedIn`, `alt` or `galleryCategory` here without touching components.
 */

export type GalleryCategory = "classroom" | "activities" | "events" | "campus";

export type Usage =
  | "logo"
  | "hero"
  | "pillars"
  | "programs"
  | "day-timeline"
  | "gallery-teaser"
  | "gallery"
  | "events"
  | "about"
  | "team"
  | "contact"
  | "cta-banner"
  | "og-image";

export interface AssetEntry {
  original: string;
  slug: string;
  width: number;
  height: number;
  alt: string;
  usedIn: Usage[];
  /** Extra detail on placement (e.g. which program or event card) */
  notes?: string;
  objectPosition: string;
  galleryCategory: GalleryCategory | null;
}

export const assets: AssetEntry[] = [
  // ─── Brand ──────────────────────────────────────────────────────────────
  {
    original: "WhatsApp Image 2026-12-01 at 12.03.46.jpeg",
    slug: "logo",
    width: 405,
    height: 382,
    alt: "Akshara Academy logo: a smiling yellow star at the top of a ladder inside a navy circle, with the words 'Rise to the top'",
    usedIn: ["logo", "og-image"],
    notes:
      "Low-resolution JPEG on a white background. Circular crop gives a transparent PNG for header, footer, favicon and dark backgrounds. A vector or high-res PNG is needed for sharp results.",
    objectPosition: "50% 50%",
    galleryCategory: null,
  },

  // ─── Hero ───────────────────────────────────────────────────────────────
  {
    original: "WhatsApp Image 2026-12-01 at 12.10.44 (1).jpeg",
    slug: "sports-day-march-flag",
    width: 1600,
    height: 1066,
    alt: "Children in yellow and navy uniforms march on Sports Day, the girl in front holding the Indian flag, while teachers cheer",
    usedIn: ["hero", "gallery-teaser", "gallery", "events"],
    notes: "Hero image. Its yellow and navy uniforms match the logo colours. Portrait crop on mobile keeps the flag-bearer centred.",
    objectPosition: "42% 55%",
    galleryCategory: "events",
  },

  // ─── Classroom ──────────────────────────────────────────────────────────
  {
    original: "WhatsApp Image 2026-12-01 at 12.05.22.jpeg",
    slug: "classroom-chalkboard-group",
    width: 1600,
    height: 900,
    alt: "Children seated at blue tables in a bright classroom with a green chalkboard and space-themed wallpaper, guided by two teachers",
    usedIn: ["programs", "pillars", "day-timeline", "gallery-teaser", "gallery", "about"],
    notes: "Program card: Montessori Preschool. Pillar: Holistic Development. Timeline: learning time.",
    objectPosition: "45% 60%",
    galleryCategory: "classroom",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.05.23.jpeg",
    slug: "classroom-chalkboard-group-2",
    width: 1600,
    height: 900,
    alt: "Teacher in a red saree watching over children working at their blue classroom tables",
    usedIn: ["gallery"],
    notes: "Near-duplicate of classroom-chalkboard-group; gallery only.",
    objectPosition: "40% 60%",
    galleryCategory: "classroom",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.05.21 (1).jpeg",
    slug: "nursery-classroom-tables",
    width: 900,
    height: 1600,
    alt: "Nursery children in yellow uniforms sitting around long blue and green tables, with a teacher holding up an 'Ss' letter card",
    usedIn: ["programs", "gallery"],
    notes: "Program card: Nursery / Playgroup (portrait).",
    objectPosition: "35% 55%",
    galleryCategory: "classroom",
  },

  // ─── Campus ─────────────────────────────────────────────────────────────
  {
    original: "WhatsApp Image 2026-12-01 at 12.05.24.jpeg",
    slug: "outdoor-play-area",
    width: 1600,
    height: 900,
    alt: "Outdoor play area with artificial grass, a slide, play house, caterpillar tunnels and a see-saw, beside colourful wall murals",
    usedIn: ["pillars", "day-timeline", "gallery-teaser", "gallery", "about"],
    notes: "Pillar: Safe, child-friendly campus. Timeline: outdoor play.",
    objectPosition: "50% 60%",
    galleryCategory: "campus",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.05.21.jpeg",
    slug: "school-entrance",
    width: 1600,
    height: 900,
    alt: "Front of Akshara Academy on Perumal Koil Street, with its blue gate and banners for the Montessori preschool, after-school activities and daycare",
    usedIn: ["contact", "about", "gallery"],
    notes: "Helps parents recognise the building on their first visit.",
    objectPosition: "55% 45%",
    galleryCategory: "campus",
  },

  // ─── Activities ─────────────────────────────────────────────────────────
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.07.jpeg",
    slug: "outdoor-yoga",
    width: 1280,
    height: 960,
    alt: "Children in maroon uniforms doing a tree pose on colourful foam mats in the outdoor play area while a teacher looks on",
    usedIn: ["pillars", "day-timeline", "programs", "gallery-teaser", "gallery"],
    notes: "Pillar: Health & wellbeing. Timeline: yoga and movement. Program card: After-School Activities (yoga).",
    objectPosition: "45% 50%",
    galleryCategory: "activities",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.10.43.jpeg",
    slug: "bhajan-performance",
    width: 1600,
    height: 900,
    alt: "Children in festive clothes singing together on a red carpet, with a musician playing the mridangam beside them",
    usedIn: ["programs", "day-timeline", "gallery"],
    notes: "Program card: After-School Activities (bhajan, sloka, vocal). Timeline: music and rhymes.",
    objectPosition: "60% 50%",
    galleryCategory: "activities",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.10.jpeg",
    slug: "purple-colour-day",
    width: 720,
    height: 1280,
    alt: "Purple colour day display: purple cut-outs of a brinjal, octopus, flower and backpack above a table of purple toys",
    usedIn: ["gallery"],
    objectPosition: "50% 40%",
    galleryCategory: "activities",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.05 (1).jpeg",
    slug: "zoo-trip-enclosure",
    width: 1600,
    height: 737,
    alt: "Children in red and navy uniforms lined up along a fence, watching deer on a field trip to the zoo",
    usedIn: ["gallery"],
    objectPosition: "50% 70%",
    galleryCategory: "activities",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.05 (2).jpeg",
    slug: "field-trip-guindy",
    width: 1600,
    height: 737,
    alt: "Class group photo in front of the colourful 'I love Guindy' sign with teachers on either side",
    usedIn: ["gallery-teaser", "gallery", "events"],
    notes: "Past event card: Field trip to Guindy.",
    objectPosition: "50% 60%",
    galleryCategory: "activities",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.05.jpeg",
    slug: "zoo-trip-fence",
    width: 1600,
    height: 737,
    alt: "Children peering through a tall mesh fence at a green enclosure during their zoo visit",
    usedIn: ["gallery"],
    objectPosition: "50% 65%",
    galleryCategory: "activities",
  },

  // ─── Events: Sports Day ─────────────────────────────────────────────────
  {
    original: "WhatsApp Image 2026-12-01 at 12.10.45.jpeg",
    slug: "sports-day-banner",
    width: 1600,
    height: 1066,
    alt: "Yellow and green balloon arch framing the Akshara Academy Sports Day banner dated Saturday 5 September 2026",
    usedIn: ["events"],
    notes: "Past event card cover: Sports Day 2026.",
    objectPosition: "50% 50%",
    galleryCategory: null,
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.10.44.jpeg",
    slug: "sports-day-pyramid",
    width: 1600,
    height: 1066,
    alt: "Children form a human pyramid on Sports Day while a teacher steadies the boy on top",
    usedIn: ["cta-banner", "gallery"],
    objectPosition: "45% 55%",
    galleryCategory: "events",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.09.jpeg",
    slug: "sports-day-drill",
    width: 1280,
    height: 853,
    alt: "Children in green T-shirts doing a pom-pom drill, each standing inside a hoop on the sports ground",
    usedIn: ["gallery"],
    objectPosition: "50% 55%",
    galleryCategory: "events",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.09 (1).jpeg",
    slug: "sports-day-trophies",
    width: 1280,
    height: 853,
    alt: "Rows of gold Sports Day winner trophies on a red and yellow draped table",
    usedIn: ["gallery"],
    objectPosition: "50% 40%",
    galleryCategory: "events",
  },

  // ─── Events: Annual Day ─────────────────────────────────────────────────
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.08 (2).jpeg",
    slug: "annual-day-welcome-speech",
    width: 1600,
    height: 1067,
    alt: "A speaker addresses the audience at the Akshara Academy annual day as guests sit on stage beneath the school banner",
    usedIn: ["events", "gallery"],
    notes: "Past event card: Annual Day. Names of the people on stage are unknown, so no captions are added.",
    objectPosition: "45% 45%",
    galleryCategory: "events",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.08 (1).jpeg",
    slug: "annual-day-hawaiian-dance",
    width: 1600,
    height: 1067,
    alt: "Little ones in grass skirts and flower garlands dancing on stage in front of a beach backdrop",
    usedIn: ["gallery-teaser", "gallery"],
    objectPosition: "40% 45%",
    galleryCategory: "events",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.08.jpeg",
    slug: "annual-day-red-dance",
    width: 1600,
    height: 1067,
    alt: "Girls in red frilled skirts and gold tops waving pom-poms during a stage dance",
    usedIn: ["gallery"],
    objectPosition: "45% 50%",
    galleryCategory: "events",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.07 (1).jpeg",
    slug: "teachers-stage-dance",
    width: 1600,
    height: 1067,
    alt: "Teachers in matching floral sarees performing together on stage in front of a peacock-feather screen",
    usedIn: ["team", "gallery"],
    notes: "Only group photo of staff, used as the team section header until individual photos arrive.",
    objectPosition: "60% 35%",
    galleryCategory: "events",
  },

  // ─── Events: Festivals ──────────────────────────────────────────────────
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.04.jpeg",
    slug: "janmashtami-group",
    width: 1600,
    height: 1200,
    alt: "Children dressed as Krishna and Radha smiling in front of a marigold-decorated cradle for Janmashtami",
    usedIn: ["gallery-teaser", "gallery", "events"],
    notes: "Past event card: Janmashtami celebration.",
    objectPosition: "50% 40%",
    galleryCategory: "events",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.03.jpeg",
    slug: "janmashtami-krishna",
    width: 1200,
    height: 1600,
    alt: "A child dressed as little Krishna stands beside a marigold cradle with a butter pot and peacock decorations",
    usedIn: ["gallery"],
    objectPosition: "50% 40%",
    galleryCategory: "events",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.04 (1).jpeg",
    slug: "onam-traditional-wear",
    width: 900,
    height: 1600,
    alt: "Children in traditional Kerala clothes pose in front of a hand-painted 'Happy Onam' board",
    usedIn: ["gallery"],
    objectPosition: "50% 45%",
    galleryCategory: "events",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.09.04 (2).jpeg",
    slug: "onam-pookalam",
    width: 1600,
    height: 900,
    alt: "Children sitting around a colourful flower pookalam with a brass lamp in the centre as their teacher smiles",
    usedIn: ["events", "gallery", "day-timeline"],
    notes: "Past event card: Onam. Timeline: circle time.",
    objectPosition: "45% 50%",
    galleryCategory: "events",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.10.43 (1).jpeg",
    slug: "ganesh-chaturthi-group",
    width: 1600,
    height: 900,
    alt: "Children dressed as Lord Shiva, Parvati and other deities seated on a decorated stage for Ganesh Chaturthi",
    usedIn: ["events", "gallery"],
    notes: "Past event card: Ganesh Chaturthi.",
    objectPosition: "50% 45%",
    galleryCategory: "events",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.10.43 (2).jpeg",
    slug: "ganesh-chaturthi-pair",
    width: 737,
    height: 1600,
    alt: "Two children dressed as Parvati and Shiva sitting side by side under a 'Happy Ganesh Chaturthi' banner",
    usedIn: ["gallery"],
    objectPosition: "50% 30%",
    galleryCategory: "events",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.11.49.jpeg",
    slug: "independence-day",
    width: 1600,
    height: 1200,
    alt: "Children dressed as freedom fighters and national leaders seated under a 'Happy Independence Day' board with tricolour flags",
    usedIn: ["events", "gallery"],
    notes: "Past event card: Independence Day.",
    objectPosition: "50% 50%",
    galleryCategory: "events",
  },
  {
    original: "WhatsApp Image 2026-12-01 at 12.15.30.jpeg",
    slug: "festivals-collage",
    width: 899,
    height: 1599,
    alt: "Collage of Navaratri, Halloween and Diwali celebrations at Akshara Academy",
    usedIn: ["gallery"],
    notes:
      "This is a collage. Plan: crop the large Halloween panel and the Navaratri and Diwali panels into three separate gallery images (each about 450px wide), so the gallery has no collage tiles.",
    objectPosition: "50% 45%",
    galleryCategory: "events",
  },
];

/**
 * Sections with no suitable image (flagged for the owner):
 *  - Team grid: no individual teacher portraits (the teachers' group photo is used as the header only)
 *  - Founder's note: no founder photo
 *  - Daycare program card: no daycare photo (nap room, meals, afternoon care)
 *  - Testimonials: no parent photos (initial avatars will be used, which is fine)
 *  - Awards and affiliations marquee: no partner or accreditation logo files
 *    (the banner shows small logos and "ISO 9001:2015 certified" but they're unreadable)
 *  - Upcoming events: every photo is from a past event
 *  - Meals and transport ("Why parents choose us"): icons only, no photos
 */
export const missingImages = [
  "team-portraits",
  "founder-photo",
  "daycare",
  "affiliation-logos",
  "upcoming-events",
] as const;
