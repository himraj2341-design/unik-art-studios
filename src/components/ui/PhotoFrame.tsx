import Image from "next/image";
import type { Photo } from "@/types/gallery";

/** Fills its box with the photo, or with a labelled tint until the studio supplies one. */
export function PhotoFrame({
  photo,
  sizes,
  className = "",
  imageClassName = "",
  hero = false,
}: {
  photo: Photo;
  sizes: string;
  /** Sets the box: aspect ratio, tint and label colour. */
  className?: string;
  imageClassName?: string;
  /** Loads the photo straight away, for the first screen only. */
  hero?: boolean;
}) {
  return (
    <div className={`relative grid place-items-center overflow-hidden ${className}`}>
      {photo.src ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          loading={hero ? "eager" : "lazy"}
          fetchPriority={hero ? "high" : "auto"}
          className={`object-cover ${imageClassName}`}
        />
      ) : (
        <span className="px-3 text-center text-sm">{photo.alt}</span>
      )}
    </div>
  );
}
