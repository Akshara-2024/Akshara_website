# Akshara Academy: Play School & Daycare website

Marketing website for **Akshara Academy Play School & Daycare**, No. 47A, Perumal Koil Street, Alapakkam, Chennai – 600116.

Built with Next.js (App Router) + TypeScript, Tailwind CSS, Framer Motion, `next/image` and `next/font`.

> **Status:** All pages built and audited: Home, About, Programs, Gallery, Events, Contact and the 404 page. What's left is filling in the `{{TODO}}` details below and adding the email key.

---

## Quick start

```bash
npm i
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build && npm start
```

Requires Node 22.6 or newer (Node 24 recommended).

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | What it's for |
|---|---|
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) used to email form submissions |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries and newsletter sign-ups |
| `CONTACT_FROM_EMAIL` | Verified sender, e.g. `Akshara Academy <hello@aksharaacademyalapakkam.in>`. Verify the domain in Resend first. |
| `NEXT_PUBLIC_SITE_URL` | Public URL (used in the sitemap, canonical links and Open Graph), e.g. `https://www.aksharaacademyalapakkam.in` |

In development without `RESEND_API_KEY`, form submissions are printed to the terminal instead of emailed. In production without it, the form shows a friendly "please WhatsApp us" message.

## Editing content (no code needed)

Everything a parent reads lives in `/content`:

| File | What's in it |
|---|---|
| `content/site.ts` | School name, phones, WhatsApp, email, address, Google Maps link, timings, social links, admissions year |
| `content/home.ts` | All Home page text: hero, pillars, stats, daily routine, "why parents choose us", CTA, newsletter |
| `content/about.ts` | About page: story, approach, founder's note, team, safety |
| `content/contact.ts` | Contact page text and the enquiry form's age/program options |
| `content/gallery.ts` | Gallery page text and filter labels (photos come from `assets-map.ts`) |
| `content/programs.ts` | Programs (age, timings, focus areas, colour, photo) and the after-school activity list |
| `content/events.ts` | Upcoming events (`upcomingEvents`) and past highlights (`pastEvents`) |
| `content/testimonials.ts` | Parent reviews |
| `content/affiliations.ts` | Award or affiliation logos (the marquee is hidden while this is empty) |
| `content/navigation.ts` | Menu links and button labels |
| `content/assets-map.ts` | Every photo: alt text, where it's used, focal point (`objectPosition`), gallery category |

Save the file and the page updates. Icons are referred to by name (see `components/ui/Icon.tsx`).

**Adding an upcoming event:** add an object to `upcomingEvents` in `content/events.ts` with a `date` like `"2027-01-24"` and an `image` slug. The Home page then switches from "Recent highlights" to "Coming up at Akshara".

## Images

- Untouched originals are kept in `/assets/originals`.
- `npm run images` re-runs the pipeline (`scripts/process-images.ts`):
  - writes a stripped (no EXIF/GPS), high-quality WebP master per photo to `/public/images`
  - generates blur placeholders
  - splits the festival collage into four separate photos
  - builds the logo variants in `/public/brand` (transparent circle, on-dark version), `app/icon.png`, `app/apple-icon.png` and `app/opengraph-image.jpg`
  - writes `content/images.generated.ts`
- At request time, `next/image` serves **AVIF (WebP fallback)** at **480 / 768 / 1200 / 1920w** (see `next.config.mjs`). The originals are at most 1600px wide, so 1600px is the largest size actually served.
- Measured on the production build: every AVIF is **under 200KB** and the hero is 98KB AVIF / 168KB WebP. In the WebP fallback (only browsers without AVIF), seven busy photos are 210–320KB at full 1600px width.

### Replacing or adding a photo

1. Drop the new file into `/assets`.
2. Add an entry to `content/assets-map.ts` (original file name, a new `slug`, `alt`, `usedIn`, `objectPosition`, `galleryCategory`).
3. Run `npm run images`.
4. Use the slug wherever you need it (e.g. `image: "my-new-slug"` in `content/programs.ts`).

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. The framework is detected automatically.
3. Add the environment variables above under **Settings → Environment Variables**.
4. Deploy, then add your domain (`aksharaacademyalapakkam.in`) under **Settings → Domains**.

## Project structure

```
app/                 routes, layout, server actions, sitemap, robots, icons, OG image
components/motion/   Reveal, Stagger, PopIn, CountUp, Parallax, Marquee, ScrollLine, ScrollProgress, PageTransition
components/ui/       Button, SnapCarousel, TiltCard, SmartImage, Logo, Icon, Doodles, WaveDivider, SectionHeading
components/layout/   Header, MobileMenu, Footer, MobileActionBar, WhatsAppFab, JsonLd
components/sections/ one folder per page, one component per section
content/             all editable text and data
lib/                 helpers (images, email, validation, JSON-LD, hooks)
scripts/             image pipeline
```

## Forms

- **Contact → enquiry form** (`components/sections/contact/EnquiryForm.tsx`, server action `submitEnquiry` in `app/actions.ts`): parent name, mobile (Indian 10-digit, `+91`/`0` accepted), optional email, child's age, program and message. Values are validated in the browser and again on the server with zod, and a hidden honeypot field catches bots. On success it shows a check-mark and confetti.
- Links can prefill the form: `/contact?program=Mont%20I` selects a program, and `/contact?enquiry=visit` selects "School visit only".
- **Home → newsletter**: email only, same validation and honeypot approach.
- The Google Map loads only when a visitor taps "Show map", which keeps the page fast and avoids third-party cookies until then.

## Motion and accessibility notes

- Content is in the server HTML and visible before JavaScript runs. Animations only hide things that are below the fold, then reveal them on scroll.
- With "reduce motion" switched on in the phone or computer settings, all content is shown straight away: no scroll reveals, parallax, marquee, counting numbers, confetti, carousel autoplay or button bounce.
- Keyboard focus is always visible: a navy outline on light sections and a yellow one on dark sections (`app/globals.css`). The first Tab on any page shows a "Skip to content" link.
- On touch devices there is no hover tilt or mouse parallax. Cards give tap feedback instead, reveal distances are shorter, and reveals trigger earlier.
- The mobile menu closes on link tap, Escape, the phone's back gesture and swiping right or down. Focus is trapped while it's open.
- Gallery lightbox: ←/→ and Esc on keyboard; swipe left/right and swipe down to close on phones; the back gesture closes it; pinch-zoom is left to the browser.

---

## Lighthouse results

Mobile Lighthouse 13.8, run against `npm run build && npm start` on a laptop (simulated slow 4G and mid-range phone). Accessibility was also run with reduced motion forced on, so every section was on screen and checked.

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Home | 94 | 100 | 100 | 100 |
| About | 100 | 100 | 100 | 100 |
| Programs | 98 | 100 | 100 | 100 |
| Gallery | 99 | 100 | 100 | 100 |
| Events | 100 | 100 | 100 | 100 |
| Contact | 100 | 100 | 100 | 100 |

Layout shift is 0 on every page. The first visit after each deploy is slower (about 68 on Home) while photos are resized and cached for the first time; after that they're served from cache. To re-check after a change:

```bash
npm run build && npm start
```

```bash
npx lighthouse http://localhost:3000 --view
```

## `{{TODO}}` placeholders still to fill

| Where | What's needed |
|---|---|
| `content/site.ts` → `hours.days` / `schemaDays` | Working days (e.g. Monday – Saturday). Also enables opening hours in Google's structured data. |
| `content/site.ts` → `admissions.year` | Academic year for "Admissions open" (e.g. 2027–28) |
| `content/site.ts` → `map` | Exact Google Maps share link and embed URL. A search link based on the address is used for now. |
| `content/site.ts` → `social` | Instagram / Facebook / YouTube URLs (hidden while empty) |
| `content/home.ts` → `stats[3]` | Fourth stat, e.g. years running or number of families (must be real) |
| `content/home.ts` → `dayTimeline` | Confirm the order of the daily routine and add times between 9:30 AM and 2:00 PM |
| `content/programs.ts` | Ages for the after-school activities (Yoga, Carnatic vocal, Abacus, Vedic Maths, Hindi) and batch timings. Daycare meals / nap routine. Please also confirm the focus-area bullets (Nursery's are new). |
| `content/testimonials.ts` | Three real parent reviews (with permission) |
| `content/events.ts` → `upcomingEvents` | Any upcoming events |
| `content/affiliations.ts` | Logo files for ISO 9001:2015 or partner bodies, if you'd like the marquee |
| Photos | A staff group photo (`content/about.ts` → `team.groupPhoto`), teacher portraits (team grid), founder photo, a daycare photo. A vector or high-resolution logo would also make it sharper on retina screens. |
| `content/about.ts` → `story.paragraphs[2]` | How and when the school started, and the founder's vision |
| `content/about.ts` → `founder` | Founder's name, role and a short message to parents (plus a photo slug, once available) |
| `content/about.ts` → `team.members` | Teacher names, roles and photo slugs (the grid appears once filled) |
| `content/programs.ts` → `daycareRoutine` | What happens in daycare between 2 PM and 7 PM |

Facts already used, from the school's storefront banner and the owner: ISO 9001:2015 certified · 10:1 teacher ratio · CCTV monitoring · 24/7 power backup · syllabus compatible with CBSE & IGCSE · affordable fees · Montessori Preschool (Playgroup to Mont II) · after-school: Yoga, Carnatic vocal, Abacus, Vedic Maths, Hindi tuition, tuition for Classes 1 – 10 (CBSE & State Board), special Maths tuition for Classes 6 – 12. Class ages and timings from the school (Dec 2026): Playgroup 2–2 yrs 11 months and Nursery 3–3 yrs 11 months, 9:30 AM – 12:30 PM; Mont I 4–4 yrs 11 months and Mont II 5–5 yrs 11 months, 9:30 AM – 2 PM; Daycare from 2 years, 9 AM – 7 PM. No transport facility.
