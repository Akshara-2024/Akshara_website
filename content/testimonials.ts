export interface Testimonial {
  name: string;
  relation: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** optional slug of a parent photo; initials are shown otherwise */
  photo?: string;
}

/**
 * {{TODO: replace with real parent reviews (with their permission).}}
 * Tip: copy them from your Google Business reviews. Never publish made-up reviews.
 */
export const testimonials: Testimonial[] = [
  { name: "{{TODO: Parent name}}", relation: "{{TODO: e.g. Parent of a Mont I child}}", quote: "{{TODO: Parent review #1}}", rating: 5 },
  { name: "{{TODO: Parent name}}", relation: "{{TODO: e.g. Parent of a Playgroup child}}", quote: "{{TODO: Parent review #2}}", rating: 5 },
  { name: "{{TODO: Parent name}}", relation: "{{TODO: e.g. Daycare parent}}", quote: "{{TODO: Parent review #3}}", rating: 5 },
];
