import { ImageReveal, Parallax, Reveal, WordReveal } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { Photo } from "@/types/gallery";

export function About({ photos: [main, detail] }: { photos: Photo[] }) {
  return (
    <section id="about" className="relative isolate">
      <div aria-hidden="true" className="light-leak" />
      <div className="shell grid items-center gap-14 py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-24 lg:py-40">
      <div className="relative pr-[14%] pb-[16%]">
        <ImageReveal>
          <Parallax className="aspect-[4/5]">
            <PhotoFrame photo={main} sizes="(min-width: 1024px) 560px, 80vw" className="h-full bg-tint" />
          </Parallax>
        </ImageReveal>
        <ImageReveal delay={0.25} className="absolute right-0 bottom-0 w-[46%] border-8 border-white lg:border-12">
          <PhotoFrame photo={detail} sizes="(min-width: 1024px) 280px, 45vw" className="aspect-square bg-tint" />
        </ImageReveal>
      </div>
      <Reveal>
        <p className="eyebrow">The studio</p>
        <h2 className="heading mt-5">
          <WordReveal text="We photograph the feeling, *not *just *the *function." />
        </h2>
        <div className="mt-7 max-w-[520px] space-y-5 leading-[1.75] text-muted">
          <p>
            A father looking away during the vidaai. Cousins laughing at the wrong time. The quiet minute before the
            baraat arrives. These are the pictures families go back to, and they are never the posed ones.
          </p>
          <p>
            So we stay close, keep quiet and let the day happen. Weddings are where we spend most of our time, and we
            bring the same care to baby showers, maternity portraits and family celebrations.
          </p>
          <p>
            Photographs and films are planned together, so what you receive is one story, with a beginning, a middle and
            the people you love all the way through it.
          </p>
        </div>
      </Reveal>
      </div>
    </section>
  );
}
