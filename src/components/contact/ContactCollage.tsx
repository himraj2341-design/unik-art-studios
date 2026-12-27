import { ImageReveal } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { Photo } from "@/types/gallery";

/** Where each photo sits; together they fill a grid of six columns by eight rows. */
const places = [
  "col-start-1 col-span-4 row-start-1 row-span-4",
  "col-start-5 col-span-2 row-start-1 row-span-2",
  "col-start-1 col-span-2 row-start-5 row-span-4",
  "col-start-3 col-span-4 row-start-5 row-span-4",
  "col-start-5 col-span-2 row-start-3 row-span-2",
];

/** Five photos fitted together, from public/images/contact. */
export function ContactCollage({ photos }: { photos: Photo[] }) {
  return (
    <ul className="grid aspect-square grid-cols-6 grid-rows-8 gap-2 sm:gap-3">
      {places.map((place, i) => (
        <li key={place} className={`min-h-0 ${place}`}>
          <ImageReveal delay={0.25 + i * 0.12} className="h-full">
            <PhotoFrame photo={photos[i]} sizes="(min-width: 1024px) 480px, 67vw" hero={i === 0} className="h-full bg-tint" />
          </ImageReveal>
        </li>
      ))}
    </ul>
  );
}
