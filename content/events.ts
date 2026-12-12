export interface SchoolEvent {
  slug: string;
  title: string;
  /** ISO date (YYYY-MM-DD). Leave empty if unknown: the card then shows the category instead. */
  date?: string;
  category: "Celebration" | "Sports" | "Field trip" | "Annual Day" | "Admissions";
  description: string;
  image: string;
}

/**
 * Upcoming events: add future events here and they show on the Home page and the Events page.
 * {{TODO: add upcoming events, e.g. Annual Day or the admissions open day}}
 */
export const upcomingEvents: SchoolEvent[] = [];

/** Past highlights (photos supplied by the school). */
export const pastEvents: SchoolEvent[] = [
  {
    slug: "sports-day-2026",
    title: "Sports Day 2026",
    date: "2026-09-05",
    category: "Sports",
    description: "Run, play, laugh, celebrate! A march-past, drills and a human pyramid, and every participant a winner.",
    image: "sports-day-march-flag",
  },
  {
    slug: "independence-day",
    title: "Independence Day",
    category: "Celebration",
    description: "Our little freedom fighters and national leaders dressed up to celebrate India.",
    image: "independence-day",
  },
  {
    slug: "janmashtami",
    title: "Janmashtami",
    category: "Celebration",
    description: "Little Krishnas and Radhas around a marigold cradle, with butter pots and peacock feathers.",
    image: "janmashtami-group",
  },
  {
    slug: "onam",
    title: "Onam",
    category: "Celebration",
    description: "A flower pookalam made together and traditional Kerala outfits for the day.",
    image: "onam-pookalam",
  },
  {
    slug: "ganesh-chaturthi",
    title: "Ganesh Chaturthi",
    category: "Celebration",
    description: "Children dressed as Shiva, Parvati and friends for a colourful Ganesh Chaturthi.",
    image: "ganesh-chaturthi-group",
  },
  {
    slug: "guindy-field-trip",
    title: "Field trip to Guindy",
    category: "Field trip",
    description: "A day out at Guindy, watching the deer up close and learning about animals.",
    image: "field-trip-guindy",
  },
  {
    slug: "annual-day",
    title: "Annual Day",
    category: "Annual Day",
    description: "Dances, songs and proud parents: our biggest stage of the year.",
    image: "annual-day-hawaiian-dance",
  },
];

export const eventsPage = {
  hero: {
    eyebrow: "Events",
    title: "Celebrations, trips & big days",
    text: "Every month at Akshara brings something to look forward to: festivals, field trips, Sports Day and Annual Day.",
  },
  upcomingTitle: "Coming up",
  upcomingEmpty: "No upcoming events are listed right now. WhatsApp us to hear about the next celebration.",
  pastTitle: "Past highlights",
};
