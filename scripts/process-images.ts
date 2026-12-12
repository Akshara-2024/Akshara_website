/**
 * Image pipeline: `npm run images`
 *
 * - Reads every entry in content/assets-map.ts
 * - Moves the untouched originals to /assets/originals (kept forever, never edited)
 * - Writes a stripped (no EXIF/GPS), compressed WebP master per image to /public/images
 *   (next/image then serves AVIF/WebP at 480/768/1200/1920w from that master)
 * - Generates a tiny blur placeholder for each image
 * - Splits the festival collage into separate photos
 * - Builds logo variants (transparent circle, on-dark ring, favicon, apple icon) and the OG image
 * - Writes content/images.generated.ts (src, width, height, blurDataURL)
 *
 * Runs on Node 22.6+ (native TypeScript type stripping).
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { assets } from "../content/assets-map.ts";

const root = path.resolve(import.meta.dirname, "..");
const assetsDir = path.join(root, "assets");
const originalsDir = path.join(assetsDir, "originals");
const outDir = path.join(root, "public", "images");
const brandDir = path.join(root, "public", "brand");
const appDir = path.join(root, "app");
for (const d of [originalsDir, outDir, brandDir, appDir]) fs.mkdirSync(d, { recursive: true });

const MAX_W = 1920;
// Masters are sources for next/image (never served as-is), so keep them high quality.
const HERO_BUDGET = 450 * 1024;
const BUDGET = 400 * 1024;

type Generated = { src: string; width: number; height: number; blurDataURL: string };
const generated: Record<string, Generated> = {};
const report: string[] = [];

function locate(original: string) {
  const inOriginals = path.join(originalsDir, original);
  if (fs.existsSync(inOriginals)) return inOriginals;
  const inAssets = path.join(assetsDir, original);
  if (fs.existsSync(inAssets)) {
    fs.renameSync(inAssets, inOriginals); // keep the untouched file in /assets/originals
    return inOriginals;
  }
  throw new Error(`Missing asset: ${original}`);
}

async function blur(input: sharp.Sharp) {
  const buf = await input.clone().resize(16, 16, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
  return `data:image/webp;base64,${buf.toString("base64")}`;
}

async function writeMaster(slug: string, pipeline: sharp.Sharp, budget = BUDGET) {
  const meta = await pipeline.clone().metadata();
  const width = Math.min(meta.width ?? MAX_W, MAX_W);
  // Step quality down until the master is under budget.
  let quality = 86;
  let buf: Buffer;
  let info: sharp.OutputInfo;
  do {
    ({ data: buf, info } = await pipeline
      .clone()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 5, smartSubsample: true })
      .toBuffer({ resolveWithObject: true }));
    quality -= 6;
  } while (buf.length > budget && quality > 70);
  const file = path.join(outDir, `${slug}.webp`);
  fs.writeFileSync(file, buf); // sharp drops EXIF/GPS unless .keepMetadata() is called
  generated[slug] = {
    src: `/images/${slug}.webp`,
    width: info.width,
    height: info.height,
    blurDataURL: await blur(pipeline),
  };
  report.push(`${slug.padEnd(34)} ${info.width}x${info.height}  ${(buf.length / 1024).toFixed(0)}KB  q${quality + 6}`);
}

/** Collage panels (coordinates in the 899x1599 original). */
const collagePanels = [
  { slug: "navaratri-golu", left: 6, top: 6, width: 436, height: 436, alt: "Children in festive clothes standing in front of a colourful Navaratri golu display" },
  { slug: "navaratri-gathering", left: 458, top: 6, width: 436, height: 436, alt: "Children in silk pavadais seated together for a Navaratri celebration" },
  { slug: "halloween-party", left: 6, top: 462, width: 887, height: 672, alt: "Children and a teacher in front of a 'Happy Halloween' backdrop with pumpkins, bats and ghosts" },
  { slug: "diwali-celebration", left: 302, top: 1148, width: 292, height: 446, alt: "Children in traditional outfits standing under a bright 'Happy Diwali' board" },
];

async function processLogo(original: string) {
  const src = sharp(locate(original)).rotate();
  const { width = 0, height = 0 } = await src.metadata();
  // Find the logo's bounding box by trimming the near-white background.
  const { info } = await src.clone().trim({ background: "#ffffff", threshold: 30 }).toBuffer({ resolveWithObject: true });
  const size = Math.min(info.width, info.height, width, height);
  const left = Math.max(0, Math.round(-(info.trimOffsetLeft ?? 0) + (info.width - size) / 2));
  const top = Math.max(0, Math.round(-(info.trimOffsetTop ?? 0) + (info.height - size) / 2));
  const square = await src.clone().extract({ left, top, width: size, height: size }).toBuffer();
  const r = size / 2;
  const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${r}" cy="${r}" r="${r - 1}" fill="#fff"/></svg>`);
  const circle = await sharp(square).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();

  await sharp(circle).resize(256).png({ compressionLevel: 9 }).toFile(path.join(brandDir, "logo-256.png"));
  await sharp(circle).resize(128).png({ compressionLevel: 9 }).toFile(path.join(brandDir, "logo-128.png"));
  await sharp(circle).resize(256).webp({ quality: 90 }).toFile(path.join(brandDir, "logo-256.webp"));

  // For dark backgrounds: the same logo, untouched, with a thin cream ring around it so the navy edge stays visible.
  const ring = 10;
  const big = size + ring * 2;
  const R = big / 2;
  const ringSvg = Buffer.from(`<svg width="${big}" height="${big}"><circle cx="${R}" cy="${R}" r="${R - 1}" fill="#FFF9EC"/></svg>`);
  const onDark = await sharp(ringSvg).composite([{ input: circle, left: ring, top: ring }]).png().toBuffer();
  await sharp(onDark).resize(256).png({ compressionLevel: 9 }).toFile(path.join(brandDir, "logo-on-dark-256.png"));

  // Favicons (Next.js picks these up from /app by file convention).
  await sharp(circle).resize(192).png().toFile(path.join(appDir, "icon.png"));
  const appleBg = Buffer.from(`<svg width="180" height="180"><rect width="180" height="180" fill="#FFF9EC"/></svg>`);
  const apple = await sharp(circle).resize(164).toBuffer();
  await sharp(appleBg).composite([{ input: apple, left: 8, top: 8 }]).png().toFile(path.join(appDir, "apple-icon.png"));

  generated.logo = {
    src: "/brand/logo-256.png",
    width: 256,
    height: 256,
    blurDataURL: await blur(sharp(circle)),
  };
  report.push(`logo (circle ${size}px source → 256px variants)`);
  return circle;
}

async function buildOgImage(heroSlug: string, logo: Buffer) {
  const W = 1200;
  const H = 630;
  const hero = await sharp(path.join(outDir, `${heroSlug}.webp`)).resize(W, H, { fit: "cover", position: "attention" }).toBuffer();
  const overlay = Buffer.from(`
    <svg width="${W}" height="${H}">
      <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#0B0A4A" stop-opacity="0.94"/><stop offset="0.62" stop-color="#0B0A4A" stop-opacity="0.55"/><stop offset="1" stop-color="#0B0A4A" stop-opacity="0"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#g)"/>
      <text x="64" y="380" font-family="Arial Rounded MT Bold, Helvetica, Arial, sans-serif" font-size="66" font-weight="700" fill="#FCE35F">Akshara Academy</text>
      <text x="64" y="440" font-family="Helvetica, Arial, sans-serif" font-size="34" fill="#FFF9EC">Play School &amp; Daycare</text>
      <text x="64" y="492" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#FFF9EC" opacity="0.85">Alapakkam, Chennai</text>
    </svg>`);
  const logoSmall = await sharp(logo).resize(190).toBuffer();
  await sharp(hero)
    .composite([{ input: overlay }, { input: logoSmall, left: 64, top: 110 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(appDir, "opengraph-image.jpg"));
  fs.copyFileSync(path.join(appDir, "opengraph-image.jpg"), path.join(appDir, "twitter-image.jpg"));
  fs.writeFileSync(path.join(appDir, "opengraph-image.alt.txt"), "Akshara Academy Play School & Daycare, Alapakkam, Chennai");
  fs.writeFileSync(path.join(appDir, "twitter-image.alt.txt"), "Akshara Academy Play School & Daycare, Alapakkam, Chennai");
  report.push("opengraph-image.jpg 1200x630");
}

async function main() {
  let logo: Buffer | null = null;
  let heroSlug = "";
  for (const a of assets) {
    if (a.usedIn.includes("logo")) {
      logo = await processLogo(a.original);
      continue;
    }
    const input = sharp(locate(a.original)).rotate(); // apply EXIF orientation, then strip it
    if (a.slug === "festivals-collage") {
      for (const p of collagePanels) {
        await writeMaster(p.slug, input.clone().extract({ left: p.left, top: p.top, width: p.width, height: p.height }));
      }
      continue;
    }
    const isHero = a.usedIn.includes("hero");
    if (isHero) heroSlug = a.slug;
    await writeMaster(a.slug, input, isHero ? HERO_BUDGET : BUDGET);
  }
  if (logo && heroSlug) await buildOgImage(heroSlug, logo);

  const body = `// AUTO-GENERATED by scripts/process-images.ts — do not edit by hand. Run \`npm run images\`.
export type GeneratedImage = { src: string; width: number; height: number; blurDataURL: string };

export const generatedImages: Record<string, GeneratedImage> = ${JSON.stringify(generated, null, 2)};

/** Alt text for images split out of the festival collage. */
export const collageAlts: Record<string, string> = ${JSON.stringify(Object.fromEntries(collagePanels.map((p) => [p.slug, p.alt])), null, 2)};
`;
  fs.writeFileSync(path.join(root, "content", "images.generated.ts"), body);
  console.log(report.join("\n"));
  console.log(`\n${Object.keys(generated).length} images written.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
