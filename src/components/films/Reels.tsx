import { ButtonLink } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { site } from "@/lib/site";
import type { Photo } from "@/types/gallery";

/** Instagram section: covers come from public/images/reels. */
export function Reels({ covers }: { covers: Photo[] }) {
  return (
    <section className="bg-coal">
      <div className="shell grid items-center gap-14 py-20 lg:grid-cols-[1fr_1.7fr] lg:py-30">
        <Reveal>
          <p className="eyebrow text-silver">Instagram reels</p>
          <h2 className="heading mt-5">
            Made to be <em className="block">shared</em>
          </h2>
          <p className="mt-6 mb-7 leading-[1.7] text-muted">
            Short vertical edits of your haldi, sangeet, pre-wedding or baby shower{site.reelDays && `, ready within ${site.reelDays} days`}.
          </p>
          <ButtonLink href={site.social.Instagram} variant="outline">Follow @{site.instagramHandle}</ButtonLink>
        </Reveal>
        <ul className="grid grid-cols-3 gap-2.5 sm:gap-5">
          {covers.map((cover, i) => (
            <li key={i} className={i === 1 ? "-translate-y-4 lg:-translate-y-8" : ""}>
              <a
                href={site.reelLinks[i] ?? `${site.social.Instagram}/reels/`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${cover.alt}, on Instagram (opens in a new tab)`}
                data-cursor="Watch"
                className="block rounded-xl transition-transform duration-500 ease-out hover:-translate-y-3 hover:-rotate-2 sm:rounded-2xl"
              >
                <ImageReveal delay={i * 0.12}>
                  <PhotoFrame
                    photo={cover}
                    sizes="(min-width: 1024px) 245px, 33vw"
                    className={`aspect-[3/5] rounded-xl text-muted sm:rounded-2xl ${i === 1 ? "bg-tint" : "bg-tint"}`}
                  />
                </ImageReveal>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
