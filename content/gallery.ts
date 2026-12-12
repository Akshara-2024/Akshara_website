import type { GalleryCategory } from "./assets-map";

export const galleryHero = {
  eyebrow: "Gallery",
  title: "Little moments, big smiles",
  text: "A peek into classrooms, activities, celebrations and our campus.",
};

export const galleryFilters: { id: GalleryCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "classroom", label: "Classroom" },
  { id: "activities", label: "Activities" },
  { id: "events", label: "Events" },
  { id: "campus", label: "Campus" },
];
