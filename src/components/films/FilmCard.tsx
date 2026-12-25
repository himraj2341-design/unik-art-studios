import type { Film } from "@/types/gallery";
import { FilmBackdrop } from "./FilmBackdrop";
import { PlayFilm } from "./PlayFilm";

export function FilmCard({ film, className, large = false }: { film: Film; className: string; large?: boolean }) {
  return (
    <div data-cursor={film.video ? "Play" : undefined} className={`group @container relative isolate grid place-items-center overflow-hidden text-white ${className}`}>
      <FilmBackdrop film={film} play={large ? "view" : "hover"} sizes={large ? "(min-width: 1440px) 1280px, 100vw" : "(min-width: 1024px) 50vw, 100vw"} />
      <div className="flex flex-col items-center px-4 py-8 text-center">
        <PlayFilm film={film} large={large} />
        <h3
          className={`mt-5 leading-tight tracking-[0.05em] uppercase sm:mt-7 ${large ? "text-[clamp(1.75rem,5.2vw,4.75rem)]" : "text-[clamp(1.375rem,7cqw,2.625rem)]"}`}
        >
          {film.title}
        </h3>
      </div>
    </div>
  );
}
