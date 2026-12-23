import Image from "next/image";
import { ImageReveal } from "@/components/ui/Motion";
import type { GalleryPhoto } from "@/types/gallery";

const tints = ["bg-sand-1", "bg-sand-2", "bg-sand-3", "bg-sand-4"];

/** Masonry columns that keep every photo's own proportions. */
export function GalleryGrid({ photos, onOpen }: { photos: GalleryPhoto[]; onOpen: (index: number) => void }) {
  return (
    <ul className="columns-2 gap-3 sm:gap-5 lg:columns-3 lg:gap-6">
      {photos.map((photo, i) => (
        <li key={photo.src ?? i} className="mb-3 break-inside-avoid sm:mb-5 lg:mb-6">
          <ImageReveal delay={(i % 3) * 0.08}>
            <button
              type="button"
              onClick={() => onOpen(i)}
              aria-label={`Open ${photo.alt}`}
              style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              data-cursor="View"
              className={`group relative grid w-full place-items-center overflow-hidden -outline-offset-4 ${tints[i % tints.length]}`}
            >
              {photo.src ? (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 420px, 50vw"
                  className="size-full transition-transform duration-1000 ease-out group-hover:scale-105"
                />
              ) : (
                <span className="px-2 text-center text-sm">{photo.alt}</span>
              )}
              {photo.src && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 translate-y-full bg-linear-to-t from-night/85 to-transparent px-5 pt-16 pb-5 text-left font-display text-xl text-ivory italic transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 max-lg:hidden"
                >
                  {photo.alt}
                </span>
              )}
            </button>
          </ImageReveal>
        </li>
      ))}
    </ul>
  );
}
