import Image from "next/image";
import type { Film } from "@/types/gallery";

/** The film's poster, or its opening frame when there is no poster. */
export function FilmBackdrop({ film, sizes, eager = false }: { film: Film; sizes: string; eager?: boolean }) {
  if (!film.poster && !film.video) return null;
  const zoom = "absolute inset-0 -z-10 size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-104";
  return (
    <>
      {film.poster ? (
        <Image src={film.poster} alt="" fill sizes={sizes} loading={eager ? "eager" : "lazy"} className={zoom} />
      ) : (
        <video src={`${film.video}#t=0.5`} preload="metadata" muted playsInline tabIndex={-1} aria-hidden="true" className={zoom} />
      )}
      <div className="absolute inset-0 -z-10 bg-night/45" />
    </>
  );
}
