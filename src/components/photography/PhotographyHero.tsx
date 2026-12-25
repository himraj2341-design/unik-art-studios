import { ButtonLink } from "@/components/ui/Button";
import { Enter, FanOut, HeadlineLines } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { Photo } from "@/types/gallery";

export function PhotographyHero({ photos }: { photos: Photo[] }) {
  return (
    <section className="shell relative grid items-center gap-16 overflow-hidden pt-32 pb-16 lg:min-h-[724px] lg:grid-cols-[1fr_1.05fr] lg:gap-8 lg:pt-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-0 left-2 overflow-hidden font-display text-[clamp(8rem,16vw,14.5rem)] leading-none tracking-[0.04em] text-white/6 select-none lg:top-[294px] lg:right-[400px] lg:left-[108px]"
      >
        PORTRAITS
      </span>
      <div className="relative">
        <Enter>
          <p className="eyebrow">Gallery of stories</p>
        </Enter>
        <h1 className="mt-7 text-[clamp(3.25rem,7.2vw,6.5rem)] leading-[0.98] uppercase">
          <HeadlineLines lines={["Fine art", <em key="imagery">imagery.</em>]} />
        </h1>
        <Enter delay={0.45}>
          <p className="mt-7 max-w-[470px] text-[1.0625rem] leading-[1.7] text-muted">
            Candid, editorial and traditional photography — edited by hand and delivered as an online gallery and a
            printed album.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="#functions" variant="solid">Every function</ButtonLink>
            <ButtonLink href="#gallery" variant="outline">Open the gallery</ButtonLink>
          </div>
        </Enter>
      </div>
      <Enter delay={0.25} rotate={-3} className="relative mx-auto w-[92%] max-w-[680px] lg:w-full">
        <div className="grid grid-cols-3 items-center gap-2.5 bg-mount px-[5.5%] py-[9%] shadow-lift">
          {photos.map((photo, i) => (
            <FanOut key={i} from={1 - i}>
              <PhotoFrame
                photo={photo}
                sizes="(min-width: 1024px) 210px, 30vw"
                hero
                className={`text-white shadow-card ${i === 1 ? "aspect-[3/5] bg-tint" : "aspect-[3/4] bg-tint"}`}
              />
            </FanOut>
          ))}
        </div>
      </Enter>
    </section>
  );
}
