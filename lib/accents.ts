import type { Accent } from "@/content/programs";

/** Tailwind class sets per accent colour (kept as full strings so Tailwind can see them). */
export const accent: Record<Accent | string, { bg: string; soft: string; text: string; ring: string; dot: string; shadow: string }> = {
  star: { bg: "bg-star", soft: "bg-star-50", text: "text-star-700", ring: "ring-star/60", dot: "bg-star-500", shadow: "hover:shadow-star" },
  royal: { bg: "bg-royal", soft: "bg-royal-50", text: "text-royal", ring: "ring-royal/30", dot: "bg-royal", shadow: "hover:shadow-lift" },
  leaf: { bg: "bg-leaf", soft: "bg-leaf-50", text: "text-leaf-700", ring: "ring-leaf/40", dot: "bg-leaf", shadow: "hover:shadow-soft" },
  berry: { bg: "bg-berry", soft: "bg-berry-50", text: "text-berry-700", ring: "ring-berry/40", dot: "bg-berry", shadow: "hover:shadow-berry" },
  orange: { bg: "bg-orange", soft: "bg-orange-50", text: "text-orange-700", ring: "ring-orange/40", dot: "bg-orange", shadow: "hover:shadow-star" },
};
