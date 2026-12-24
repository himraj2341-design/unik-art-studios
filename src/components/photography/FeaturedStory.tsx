import { ButtonLink } from "@/components/ui/Button";
import { ImageReveal, Parallax, Reveal } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { story } from "@/lib/site";
import type { Photo } from "@/types/gallery";

export function FeaturedStory({ photos: [main, ...details] }: { photos: Photo[] }) {
  const sizes = "(min-width: 1024px) 320px, 50vw";
  return (
    <section id="story" className="bg-coal">
      <div className="shell grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-30">
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          <ImageReveal className="row-span-2">
            <Parallax className="h-full">
              <PhotoFrame photo={main} sizes={sizes} className="h-full bg-tint" />
            </Parallax>
          </ImageReveal>
          {details.map((photo, i) => (
            <ImageReveal key={i} delay={0.12 * (i + 1)}>
              <PhotoFrame photo={photo} sizes={sizes} className={`aspect-square ${i ? "bg-tint" : "bg-tint"}`} />
            </ImageReveal>
          ))}
        </div>
        <Reveal>
          <p className="eyebrow">Featured story</p>
          <h2 className="mt-5 text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.1]">
            {story.first} &amp; <em>{story.second}</em>
          </h2>
          {story.place && <p className="mt-5 text-[0.8125rem] tracking-[0.25em] text-muted uppercase">{story.place}</p>}
          <p className="mt-6 mb-7 leading-[1.7] text-muted">{story.text}</p>
          <ButtonLink href="/contact" variant="outline">Book a similar shoot</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
