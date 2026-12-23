"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Star } from "@/components/ui/Logo";
import { Reveal, useMedia } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { services } from "@/data/services";
import type { Photo } from "@/types/gallery";

/** Photo shapes along the strip, in the order of data/services.ts. `drop` lowers a photo for rhythm. */
const shapes = [
  { width: "lg:w-[78vh]", drop: "" },
  { width: "lg:w-[64vh]", drop: "lg:mt-[9vh]" },
  { width: "lg:w-[72vh]", drop: "" },
  { width: "lg:w-[42vh]", drop: "lg:mt-[9vh]" },
  { width: "lg:w-[42vh]", drop: "" },
  { width: "lg:w-[74vh]", drop: "lg:mt-[9vh]" },
  { width: "lg:w-[70vh]", drop: "" },
  { width: "lg:w-[88vh]", drop: "lg:mt-[9vh]" },
];

/**
 * A strip of services. On large screens the section holds still while scrolling moves the strip sideways.
 * On phones, and with reduced motion, it is an ordinary strip to swipe.
 */
export function Services({ photos }: { photos: Photo[] }) {
  const section = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const pinned = useMedia("(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)");
  const [distance, setDistance] = useState(0);
  const travel = pinned ? distance : 0;

  useEffect(() => {
    const element = strip.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setDistance(Math.max(0, element.scrollWidth - window.innerWidth)));
    observer.observe(element);
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 260, damping: 45 });
  const x = useTransform(smooth, (value) => -value * travel);
  const starX = useTransform(smooth, (value) => `${value * 100}%`);

  // Keyboard users: bring the focused service into view by scrolling the page to its place on the strip.
  function followFocus(event: FocusEvent) {
    const item = event.target.closest<HTMLElement>("[data-panel]");
    if (!travel || !item || !section.current || !event.target.matches(":focus-visible")) return;
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + Math.min(travel, Math.max(0, item.offsetLeft - 120)), behavior: "instant" });
  }

  return (
    <section
      id="services"
      ref={section}
      style={travel ? { height: `calc(100vh + ${travel}px)` } : undefined}
      className="bg-night text-ivory"
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-clip pt-16" : "py-24"}>
        <motion.div
          ref={strip}
          style={{ x }}
          onFocus={followFocus}
          className={`flex gap-6 px-5 sm:px-10 lg:gap-[7vh] xl:px-20 ${pinned ? "w-max" : "snap-x snap-mandatory scroll-px-5 items-start sm:scroll-px-10 xl:scroll-px-20 overflow-x-auto pb-6"}`}
        >
          <div data-panel className="flex w-[80vw] shrink-0 snap-start flex-col justify-center sm:w-[420px] lg:w-[34vw]">
            <Reveal>
              <p className="eyebrow text-gold-pale">What we do</p>
              <h2 className="mt-5 font-display text-[clamp(2.75rem,5.4vw,5.5rem)] leading-[1.02]">
                Every celebration, <em className="block text-gold-pale">every frame.</em>
              </h2>
              <p className="mt-7 max-w-[380px] leading-[1.7] text-muted-dark">
                One team covering photographs and films, so your story looks the same everywhere it is shared.
              </p>
            </Reveal>
          </div>
          {services.map(({ slug, title, text, cta }, i) => (
            <article key={slug} data-panel className={`group w-[80vw] shrink-0 snap-start sm:w-[420px] ${shapes[i].width} ${shapes[i].drop}`}>
              <Panel photo={photos[i]} progress={smooth} moving={travel > 0} />
              <div className="mt-6 flex items-start justify-between gap-8 max-lg:flex-col max-lg:gap-4">
                <div>
                  <h3 className="text-[1.75rem] leading-tight">{title}</h3>
                  <p className="mt-2 max-w-[380px] text-[0.9375rem] leading-[1.6] text-muted-dark">{text}</p>
                  <Link href={cta.href} aria-label={`${cta.label}: ${title}`} className="link-line mt-4 text-gold-pale hover:text-gold">
                    {cta.label}
                  </Link>
                </div>
              </div>
            </article>
          ))}
          <div data-panel className="flex w-[80vw] shrink-0 snap-start flex-col items-start justify-center self-center sm:w-[420px]">
            <p className="font-display text-[clamp(2.25rem,3.6vw,3.5rem)] leading-tight">
              Pick the one that <em className="text-gold-pale">fits your day.</em>
            </p>
            <div className="mt-8">
              <ButtonLink href="/packages" variant="gold">See packages and prices</ButtonLink>
            </div>
          </div>
        </motion.div>
        {travel > 0 && (
          <div aria-hidden="true" className="absolute inset-x-20 bottom-8 h-px bg-reel">
            <motion.div style={{ x: starX }} className="absolute inset-0">
              <Star className="absolute -top-2.5 -left-2.5 size-5 text-gold" />
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

/** One photo. While the strip moves, the picture slides slightly inside its frame. */
function Panel({ photo, progress, moving }: { photo: Photo; progress: MotionValue<number>; moving: boolean }) {
  const x = useTransform(progress, [0, 1], ["6%", "-6%"]);
  return (
    <div className="overflow-hidden">
      <motion.div style={moving ? { x, scale: 1.14 } : undefined}>
        <PhotoFrame
          photo={photo}
          sizes="(min-width: 1024px) 900px, 80vw"
          imageClassName="transition-transform duration-1000 ease-out group-hover:scale-105"
          className="h-[100vw] max-h-[480px] bg-poster lg:h-[50vh] lg:max-h-none"
        />
      </motion.div>
    </div>
  );
}
