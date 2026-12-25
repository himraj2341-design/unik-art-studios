import type { CategorySlug } from "@/types/gallery";

export const categories: { slug: CategorySlug; title: string; placeholder: string }[] = [
  { slug: "weddings", title: "Weddings", placeholder: "Wedding photo" },
  { slug: "pre-wedding", title: "Pre-Wedding", placeholder: "Pre-wedding photo" },
  { slug: "baby-showers", title: "Baby Showers", placeholder: "Baby shower photo" },
  { slug: "maternity", title: "Maternity", placeholder: "Maternity photo" },
  { slug: "events", title: "Special Events", placeholder: "Event photo" },
  { slug: "portraits", title: "Portraits", placeholder: "Portrait" },
];

/** Photos on the Home page wall: five columns of three, less the title tile. */
export const WALL_PHOTOS = 14;
