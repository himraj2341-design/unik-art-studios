export type Photo = {
  /** null while the studio has not supplied the photo; the site then shows a labelled tint. */
  src: string | null;
  alt: string;
  width: number;
  height: number;
};

export type CategorySlug = "weddings" | "pre-wedding" | "baby-showers" | "maternity" | "events" | "portraits";

export type GalleryPhoto = Photo & { category: CategorySlug };

/** One function the studio covers, with the media found in its folder. */
export type Chapter = {
  slug: string;
  title: string;
  text: string;
  photos: Photo[];
  /** Silent clip and its opening frame. */
  clip: { src: string; poster: string | null } | null;
  /** Whole films to press play on, shown after the photos. */
  films: Film[];
};

export type Film = {
  title: string;
  video: string | null;
  poster: string | null;
  /** Short silent clip that moves behind the title. */
  preview?: string | null;
};
