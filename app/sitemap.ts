import type { MetadataRoute } from "next";
import { mainNav } from "@/content/navigation";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return mainNav.map((l) => ({
    url: `${site.url}${l.href === "/" ? "" : l.href}`,
    lastModified: new Date(),
    changeFrequency: l.href === "/events" || l.href === "/gallery" ? "weekly" : "monthly",
    priority: l.href === "/" ? 1 : 0.7,
  }));
}
