import type { Metadata } from "next";
import { FilmBackdrop } from "@/components/films/FilmBackdrop";
import { FilmCard } from "@/components/films/FilmCard";
import { PlayFilm } from "@/components/films/PlayFilm";
import { Reels } from "@/components/films/Reels";
import { ClosingCall } from "@/components/ui/ClosingCall";
import { Enter, HeadlineLines, ImageReveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAllFilms, getFilms, getPhotoSet } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import type { Film } from "@/types/gallery";

export const metadata: Metadata = pageMetadata(
  "Films & Reels",
  "Cinematic wedding films, highlight films and short vertical reels for haldi, sangeet, pre-wedding and baby showers.",
);

const emptyFilm: Film = { title: "[Name] & [Name]", video: null, poster: null };

export default async function FilmsPage() {
  const [[showreel], films, covers] = await Promise.all([
    getFilms("showreel"),
    getAllFilms(),
    getPhotoSet("reels", ["Haldi reel", "Pre-wedding reel", "Baby shower reel"]),
  ]);
  const reel: Film = { ...(showreel ?? emptyFilm), title: "the showreel" };
  return (
    <main className="bg-night text-ivory">
      <section className="group relative isolate grid min-h-svh place-items-center overflow-hidden bg-[linear-gradient(#1a1816,#2c2a26_45%,var(--color-night))] pt-20 text-center">
        <FilmBackdrop film={reel} sizes="100vw" eager play="view" />
        <div className="flex flex-col items-center px-4">
          <h1 className="mb-10 leading-tight uppercase">
            <HeadlineLines
              lines={[
                <span key="by" className="block pl-[0.3em] text-[clamp(1.5rem,3.7vw,3.375rem)] tracking-[0.3em]">
                  A film by
                </span>,
                <span key="name" className="block pl-[0.3em] text-[clamp(1.75rem,4.7vw,4.25rem)] tracking-[0.3em] text-gold-pale">
                  {site.name}
                </span>,
              ]}
            />
          </h1>
          <Enter delay={0.5} className="flex flex-col items-center">
            <PlayFilm film={reel} gold large />
            <p className="mt-9 text-[0.8125rem] tracking-[0.3em] text-muted-dark uppercase">Watch the showreel</p>
          </Enter>
        </div>
      </section>
      <section className="shell py-20 lg:py-30">
        <SectionHeading
          dark
          eyebrow="Cinematic films"
          title={
            <>
              Love stories, <em>in motion</em>
            </>
          }
          text="Each film loads only when you press play, so the page stays light."
        />
        <ul className="mt-13 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {(films.length ? films : [emptyFilm, emptyFilm]).map((film, i) => (
            <li key={i}>
              <ImageReveal delay={(i % 2) * 0.15}>
                <FilmCard film={film} className="aspect-[4/3] bg-frame sm:aspect-video" />
              </ImageReveal>
            </li>
          ))}
        </ul>
      </section>
      <Reels covers={covers} />
      <ClosingCall
        title={
          <>
            Your film <em className="text-gold-pale">starts here.</em>
          </>
        }
        button="Book a date"
      />
    </main>
  );
}
