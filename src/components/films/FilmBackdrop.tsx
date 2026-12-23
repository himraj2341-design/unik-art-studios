import Image from "next/image";
import { LoopVideo } from "@/components/ui/LoopVideo";
import type { Film } from "@/types/gallery";

/** The film's poster, or its opening frame when there is no poster, with the silent preview over it. */
export function FilmBackdrop({
  film,
  sizes,
  eager = false,
  play = "hover",
}: {
  film: Film;
  sizes: string;
  eager?: boolean;
  /** When the preview runs: on mouse-over, or whenever it is on screen. */
  play?: "hover" | "view";
}) {
  if (!film.poster && !film.video) return null;
  const zoom = "absolute inset-0 -z-10 size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-104";
  return (
    <>
      {film.poster ? (
        <Image src={film.poster} alt="" fill sizes={sizes} loading={eager ? "eager" : "lazy"} className={zoom} />
      ) : (
        <video src={`${film.video}#t=0.5`} preload="metadata" muted playsInline tabIndex={-1} aria-hidden="true" className={zoom} />
      )}
      {film.preview && (
        <LoopVideo
          src={film.preview}
          play={play}
          className="-z-10"
          control={play === "view" ? "right-4 bottom-4 sm:right-8 sm:bottom-8" : ""}
        />
      )}
      <div className="absolute inset-0 -z-10 bg-night/45 transition-colors duration-700 group-hover:bg-night/25" />
    </>
  );
}
