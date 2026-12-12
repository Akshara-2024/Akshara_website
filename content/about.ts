/** About page copy. */
import { site } from "./site";

export const aboutHero = {
  eyebrow: "About us",
  title: "A happy place to learn, play and rise",
  text: `${site.fullName} is a Montessori play school and daycare on Perumal Koil Street, Alapakkam. ${site.motto}.`,
  image: "school-entrance",
};

export const story = {
  eyebrow: "Our story",
  title: "Learning, culture and care under one roof",
  paragraphs: [
    "At Akshara Academy, little ones start their school journey in bright Montessori classrooms and a soft-turf play area, then stay on for daycare until 7 PM or join our after-school activities and tuition.",
    "From Sports Day and Annual Day on stage to Onam, Janmashtami, Ganesh Chaturthi, Navaratri and Diwali, every celebration is a chance for children to grow in confidence and stay connected to their culture.",
    "{{TODO: How and when Akshara Academy started, and the founder's vision (2–3 sentences)}}",
  ],
  image: "classroom-chalkboard-group",
};

export const approach = {
  eyebrow: "Our approach",
  title: "The Montessori way, with plenty of play",
  text: "Children learn best when they're curious, busy with their hands and free to work at their own pace.",
  items: [
    { icon: "shapes", title: "Hands-on learning", text: "Montessori materials turn sounds, numbers and shapes into things children can touch and explore." },
    { icon: "sprout", title: "Independence", text: "Practical life activities help children do things for themselves and feel proud of it." },
    { icon: "music", title: "Culture & creativity", text: "Rhymes, slokas, music, dance and festivals are part of everyday school life." },
    { icon: "activity", title: "Active bodies", text: "Yoga, outdoor play and Sports Day keep little bodies strong and joyful." },
  ],
};

export const founder = {
  eyebrow: "A note from our founder",
  name: "{{TODO: Founder's name}}",
  role: "{{TODO: e.g. Founder & Director}}",
  quote: "{{TODO: A short, warm message from the founder to parents (3–4 sentences)}}",
  /** slug of a founder photo once provided; initials are shown until then */
  photo: "",
};

export interface TeamMember {
  name: string;
  role: string;
  photo?: string;
}

export const team = {
  eyebrow: "Our team",
  title: "Caring teachers who know every child",
  text: "A 10:1 teacher ratio means every child gets noticed, encouraged and cared for.",
  /** slug of a staff group photo, once one is available {{TODO}} */
  groupPhoto: "",
  groupCaption: "",
  /** {{TODO: add teachers (name, role, photo slug) — the grid appears once this list has entries}} */
  members: [] as TeamMember[],
};

export const safety = {
  eyebrow: "Health & safety",
  title: "Safe hands, safe spaces",
  items: [
    { icon: "cctv", title: "CCTV monitoring", text: "Classrooms and play areas are monitored by CCTV." },
    { icon: "users", title: "10:1 teacher ratio", text: "Small groups so no child goes unnoticed." },
    { icon: "zap", title: "24/7 power backup", text: "Fans, lights and comfort, even during power cuts." },
    { icon: "tree", title: "Soft-turf play area", text: "Slides, tunnels and a see-saw on a cushioned outdoor floor." },
  ],
  image: "outdoor-play-area",
};
