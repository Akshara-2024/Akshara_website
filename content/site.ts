/**
 * School-wide details. Edit these and every page, the footer, the contact buttons,
 * the JSON-LD schema and the page metadata update together.
 *
 * Anything written as {{TODO: ...}} still needs a real value (see README).
 */
export const site = {
  name: "Akshara Academy",
  fullName: "Akshara Academy Play School & Daycare",
  tagline: "Rise to the top",
  motto: "Fun is just another word for learning",
  description:
    "Akshara Academy is a Montessori play school and daycare in Alapakkam, Chennai, offering Playgroup to Mont II, daycare until 7 PM and after-school activities under one roof.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aksharaacademyalapakkam.in",

  contact: {
    phones: [
      { label: "98419 33223", tel: "+919841933223" },
      { label: "73391 54752", tel: "+917339154752" },
    ],
    whatsapp: {
      number: "919841933223",
      message: "Hi Akshara Academy! I'd like to know more about admissions.",
    },
    email: "aksharaacademyalapakkam@gmail.com",
  },

  address: {
    line1: "No. 47A, Perumal Koil Street",
    area: "Alapakkam",
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600116",
    country: "IN",
  },

  map: {
    // {{TODO: replace with the school's exact Google Maps share link and embed URL}}
    link: "https://www.google.com/maps/search/?api=1&query=Akshara+Academy+47A+Perumal+Koil+Street+Alapakkam+Chennai+600116",
    embed: "https://www.google.com/maps?q=47A+Perumal+Koil+Street+Alapakkam+Chennai+600116&output=embed",
  },

  hours: {
    school: { label: "Play school", opens: "09:30", closes: "14:00", display: "9:30 AM – 2:00 PM" },
    daycare: { label: "Daycare", opens: "09:00", closes: "19:00", display: "9:00 AM – 7:00 PM" },
    days: "{{TODO: working days, e.g. Monday – Saturday}}",
    /** schema.org day names; leave empty until the working days are confirmed */
    schemaDays: [] as string[],
  },

  admissions: {
    open: true,
    year: "{{TODO: academic year, e.g. 2027–28}}",
  },

  social: {
    // {{TODO: add full profile URLs; empty values are hidden}}
    instagram: "",
    facebook: "",
    youtube: "",
  },

  certifications: ["ISO 9001:2015 certified"],
} as const;

export const telHref = (tel: string) => `tel:${tel}`;
export const whatsappHref = (message: string = site.contact.whatsapp.message) =>
  `https://wa.me/${site.contact.whatsapp.number}?text=${encodeURIComponent(message)}`;
export const fullAddress = () =>
  `${site.address.line1}, ${site.address.area}, ${site.address.city} – ${site.address.postalCode}`;
export const isTodo = (v: string) => v.includes("{{TODO");
