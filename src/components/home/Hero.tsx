import { ButtonLink } from "@/components/ui/Button";
import { Enter, HeadlineLines } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { Photo } from "@/types/gallery";

export function Hero({ photo }: { photo: Photo }) {
  return (
    <section className="shell relative grid items-center gap-16 overflow-hidden pt-32 pb-16 lg:min-h-[960px] lg:grid-cols-[1fr_496px] lg:gap-10 lg:pt-36 xl:pr-[106px]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-0 left-2 overflow-hidden font-display text-[clamp(8rem,17.2vw,15.5rem)] leading-none tracking-[0.06em] text-ink/5 select-none lg:top-[230px] lg:right-[400px] lg:left-[100px]"
      >
        MOMENTS
      </span>
      <div className="relative">
        <Enter>
          <p className="eyebrow">Weddings · Pre-wedding · Baby showers</p>
        </Enter>
        <h1 className="mt-7 text-[clamp(2.875rem,5.7vw,5.125rem)] leading-[1.02] lg:mt-9">
          <HeadlineLines
            lines={["Every moment", "has a story.", <em key="line">Let us capture</em>, <em key="end">yours.</em>]}
          />
        </h1>
        <Enter delay={0.55}>
          <p className="mt-7 max-w-[470px] text-[1.0625rem] leading-[1.7] text-muted">
            Photography and cinematic films for weddings, pre-wedding shoots, baby showers and the family days you will
            want to live again.
          </p>
        </Enter>
        <Enter delay={0.7} className="mt-9 flex flex-wrap gap-4">
          <ButtonLink href="/photography" variant="ink">Explore our work</ButtonLink>
          <ButtonLink href="/contact" variant="outline">Book your event</ButtonLink>
        </Enter>
      </div>
      <Enter delay={0.25} rotate={4} className="relative mx-auto w-[86%] max-w-[496px] lg:w-full">
        <figure className="bg-frame p-[5.6%] pb-0 shadow-lift">
          <PhotoFrame
            photo={photo}
            sizes="(min-width: 1024px) 440px, 80vw"
            hero
            imageClassName="motion-safe:animate-drift"
            className="aspect-[4/5] bg-stone text-ivory"
          />
          <figcaption className="pt-5 pb-12 text-center font-display text-2xl text-gold-pale italic sm:text-[1.875rem] lg:pb-16">
            Forever begins here
          </figcaption>
        </figure>
      </Enter>
    </section>
  );
}
