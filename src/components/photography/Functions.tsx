"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { FilmCard } from "@/components/films/FilmCard";
import { PlayFilm } from "@/components/films/PlayFilm";
import { Star } from "@/components/ui/Logo";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Bloom, Drift, ImageReveal, Reveal } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { Chapter, Film, Photo } from "@/types/gallery";

/** Everything the studio covers: an opening, then each function in order, then the showreel. */
export function Functions({ chapters, film }: { chapters: Chapter[]; film: Film }) {
  if (chapters.length === 0) return null;
  return (
    <section id="functions" aria-label="Every function we cover" className="scroll-mt-20 bg-night">
      <Opening />
      <Chapters chapters={chapters} />
      <div className="relative isolate grid min-h-[88svh] place-items-center overflow-hidden px-5 py-28 text-center">
        <Bloom className="absolute inset-0 -z-10">
          <PhotoFrame
            photo={{ src: "/functions/opening/together.jpg", alt: "", width: 3840, height: 2160 }}
            sizes="100vw"
            className="size-full bg-tint"
          />
          <div className="absolute inset-0 bg-linear-to-b from-night via-night/40 to-night" />
        </Bloom>
        <Reveal className="relative flex flex-col items-center">
          <PlayFilm film={film} large />
          <h3 className="mt-8 text-[clamp(2.5rem,6vw,6rem)] leading-none italic">Now watch it move</h3>
          <p className="mt-5 text-silver">
            Haldi to wedding night, in under a minute
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** The two words come in from either side and meet over the film as the page scrolls. */
function Opening() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const left = useTransform(scrollYProgress, [0.25, 0.8], ["-55vw", "0vw"]);
  const right = useTransform(scrollYProgress, [0.25, 0.8], ["55vw", "0vw"]);
  const turn = useTransform(scrollYProgress, [0.25, 0.9], [-270, 0]);
  const line = useTransform(scrollYProgress, [0.7, 0.95], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const word = "block text-[clamp(5.25rem,17vw,17rem)] leading-[0.86] italic motion-reduce:transform-none!";
  return (
    <div ref={ref} className="relative h-[170svh] motion-reduce:h-svh">
      <div className="sticky top-0 isolate grid h-svh place-items-center overflow-hidden">
        <motion.div style={{ scale }} className="absolute inset-0 -z-10 motion-reduce:transform-none!">
          <LoopVideo src="/functions/opening/film.mp4" poster="/functions/opening/film.jpg" play="view" className="grayscale" />
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-night via-night/45 to-night" />
        <div className="w-full px-5 text-center sm:px-10">
          <p className="eyebrow">One studio, start to finish</p>
          <h2 className="mt-8 lg:mt-10">
            <motion.span style={{ x: left }} className={`${word} lg:pr-[38vw]`}>
              Every
            </motion.span>
            <span className="my-4 flex items-center justify-center gap-5 lg:my-2">
              <motion.span style={{ scaleX: line }} className="h-px w-[22vw] origin-right bg-linear-to-l from-white to-transparent motion-reduce:transform-none!" />
              <motion.span style={{ rotate: turn }} className="motion-reduce:transform-none!">
                <Star className="size-8 lg:size-11" />
              </motion.span>
              <motion.span style={{ scaleX: line }} className="h-px w-[22vw] origin-left bg-linear-to-r from-white to-transparent motion-reduce:transform-none!" />
            </span>
            <motion.span style={{ x: right }} className={`${word} lg:pl-[18vw]`}>
              function
            </motion.span>
          </h2>
        </div>
      </div>
    </div>
  );
}

function Chapters({ chapters }: { chapters: Chapter[] }) {
  const list = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start center", "end center"] });
  const top = useTransform(scrollYProgress, (value) => `${value * 100}%`);
  useMotionValueEvent(scrollYProgress, "change", () => {
    const items = [...(list.current?.children ?? [])];
    const passed = items.filter((item) => item.getBoundingClientRect().top < window.innerHeight / 2).length;
    setCurrent(Math.max(0, passed - 1));
  });
  return (
    <div className="shell grid pt-16 lg:grid-cols-[190px_1fr] lg:gap-14 lg:pt-28">
      <nav aria-label="Functions" className="hidden lg:block">
        <div className="sticky top-0 flex h-svh items-center">
          <ol className="relative space-y-6 border-l border-line-strong pl-7">
            {chapters.map(({ slug, title }, i) => (
              <li key={slug}>
                <a
                  href={`#${slug}`}
                  aria-current={i === current ? "step" : undefined}
                  className={`font-display text-xl transition-colors duration-500 ${i === current ? "text-white italic" : "text-muted hover:text-white"}`}
                >
                  {title}
                </a>
              </li>
            ))}
            <motion.li aria-hidden="true" style={{ top }} className="absolute -left-2.5 -mt-2.5">
              <Star className="size-5" />
            </motion.li>
          </ol>
        </div>
      </nav>
      <div ref={list} className="min-w-0">
        {chapters.map((chapter, i) => (
          <ChapterPanel key={chapter.slug} chapter={chapter} flip={i % 2 === 1} />
        ))}
      </div>
    </div>
  );
}

/** Column span, start and drift of each photo; the pattern repeats every three. */
const layouts = [
  { span: "col-span-3 sm:col-span-5", ratio: "aspect-[4/5]", drift: 26, sizes: "(min-width: 1024px) 420px, 50vw" },
  { span: "col-span-3 self-end sm:col-span-6", ratio: "aspect-[4/5] sm:aspect-[4/3]", drift: 64, sizes: "(min-width: 1024px) 510px, 50vw" },
  { span: "col-span-6 sm:col-span-8", ratio: "aspect-[3/2]", drift: 14, sizes: "(min-width: 1024px) 680px, 100vw" },
];

const starts = ["", "sm:col-start-7", "sm:col-start-3"];

/**
 * Upright photos keep their shape where the pattern would crop them to a landscape. Very tall ones always do.
 * Three upright photos in one group stand side by side.
 */
function layoutFor(photos: Photo[], i: number) {
  const { width, height } = photos[i];
  const layout = { ...layouts[i % 3], start: starts[i % 3] };
  const tall = height / width;
  const group = photos.slice(i - (i % 3), i - (i % 3) + 3);
  if (group.length === 3 && group.every((photo) => photo.height / photo.width > 1.3)) {
    const last = i % 3 === 2;
    return {
      span: `${last ? "col-span-6" : "col-span-3"} sm:col-span-4`,
      start: "",
      ratio: last ? "aspect-[4/5] sm:aspect-[2/3]" : "aspect-[2/3]",
      drift: 14,
      sizes: `(min-width: 1024px) 340px, (min-width: 640px) 33vw, ${last ? "100vw" : "50vw"}`,
    };
  }
  const ratio = tall > 1.65 ? "aspect-[9/16]" : tall > 1.3 ? "aspect-[2/3]" : "aspect-[4/5]";
  if (tall > 1.65 && i % 3 === 0) return { ...layout, ratio };
  if (tall < 1.1 || i % 3 === 0) return layout;
  return i % 3 === 1
    ? { ...layout, span: "col-span-3 sm:col-span-5", ratio }
    : { ...layout, span: "col-span-6 sm:col-span-6", ratio, sizes: "(min-width: 1024px) 510px, 100vw" };
}

function ChapterPanel({ chapter: { slug, title, text, photos, clip, films }, flip }: { chapter: Chapter; flip: boolean }) {
  return (
    <article id={slug} className="scroll-mt-24 pb-28 lg:pb-44">
      <Reveal>
        <h3
          className={`relative z-10 text-[clamp(3.25rem,11.5vw,11.5rem)] leading-[0.9] italic ${clip ? "-mb-[0.26em]" : "mb-8"} ${flip ? "text-right lg:pr-6" : "lg:-ml-2"}`}
        >
          {title}
        </h3>
      </Reveal>
      {clip && (
        <ImageReveal>
          <Bloom className="relative aspect-[4/3] bg-tint sm:aspect-[21/8]">
            <LoopVideo src={clip.src} poster={clip.poster ?? undefined} play="view" control="right-4 bottom-4" />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-night/45 to-transparent to-45%" />
          </Bloom>
        </ImageReveal>
      )}
      <div className="mt-8 grid grid-cols-6 gap-3 sm:grid-cols-12 sm:gap-6 lg:mt-10">
        <Reveal
          className={`col-span-6 mb-6 sm:col-span-5 sm:mb-0 ${flip ? "sm:order-2 sm:col-start-8" : ""}`}
        >
          <p className="max-w-[420px] text-lg leading-[1.7] text-silver">{text}</p>
        </Reveal>
        <ul className={`col-span-full grid grid-cols-6 gap-3 sm:mt-6 sm:grid-cols-12 sm:gap-6 ${flip ? "sm:order-3 sm:[direction:rtl]" : ""}`}>
          {photos.map((photo, i) => {
            const { span, start, ratio, drift, sizes } = layoutFor(photos, i);
            return (
              <li key={photo.src} className={`${span} ${start}`}>
                <Drift distance={drift}>
                  <ImageReveal delay={(i % 3) * 0.1}>
                    <Bloom>
                      <PhotoFrame photo={photo} sizes={sizes} className={`bg-tint ${ratio}`} />
                    </Bloom>
                  </ImageReveal>
                </Drift>
              </li>
            );
          })}
        </ul>
      </div>
      {films.map((item) => (
        <ImageReveal key={item.title} className="mt-8 lg:mt-16">
          <FilmCard film={item} large className="aspect-[4/3] bg-tint sm:aspect-video" />
        </ImageReveal>
      ))}
    </article>
  );
}
