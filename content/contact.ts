/** Contact page copy and enquiry form options. */
import { programs } from "./programs";

export const contactHero = {
  eyebrow: "Contact us",
  title: "Come say hello!",
  text: "Book a school visit, ask about admissions or just say hi.",
};

export const enquiryForm = {
  title: "Send us an enquiry",
  text: "Tell us a little about your child and we'll call you back.",
  childAges: [
    "Under 2 years",
    "2 – 2 yrs 11 months (Playgroup)",
    "3 – 3 yrs 11 months (Nursery)",
    "4 – 4 yrs 11 months (Mont I)",
    "5 – 5 yrs 11 months (Mont II)",
    "6 years and above",
  ],
  programs: [...programs.map((p) => p.name), "School visit only", "Not sure yet"],
  visitMessage: "I'd like to book a school visit.",
  success: {
    title: "Thank you! 🎉",
    text: "We've received your enquiry and will call you soon. For anything urgent, WhatsApp us.",
  },
};

export const visitInfo = {
  title: "Visit the school",
  text: "We'd love to show you around our classrooms and play area. Call or WhatsApp us to pick a convenient time.",
};
