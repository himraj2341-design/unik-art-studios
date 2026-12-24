import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Bloom, ImageReveal, Reveal } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { couples } from "@/data/couples";
import type { Photo } from "@/types/gallery";

/** Matted prints of the couples, alternating black, white and full-bleed mounts. */
const mounts = ["bg-white p-[9%]", "bg-tint", "bg-tint p-[9%]", "bg-white p-[9%] pb-[20%]"];

export function Couples({ photos }: { photos: Photo[] }) {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="text-center text-[clamp(2.75rem,6vw,6rem)] leading-none">
          The <em>couples</em>
        </h2>
      </Reveal>
      <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:mt-20 lg:grid-cols-4 lg:gap-x-8">
        {couples.map(({ names, note, href }, i) => (
          <li key={names} className={i % 2 ? "lg:mt-16" : ""}>
            <Link
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              data-cursor="Open"
              className="group block"
            >
              <ImageReveal delay={i * 0.12}>
                <div className={`aspect-[3/4] ${mounts[i % mounts.length]}`}>
                  <Bloom className="h-full">
                    <PhotoFrame
                      photo={photos[i]}
                      sizes="(min-width: 1024px) 300px, 50vw"
                      imageClassName="transition-transform duration-1000 ease-out group-hover:scale-106"
                      className="h-full bg-tint"
                    />
                  </Bloom>
                </div>
              </ImageReveal>
              <h3 className="mt-5 text-xl leading-tight sm:text-2xl">{names}</h3>
              <p className="mt-1.5 text-sm text-muted transition-colors group-hover:text-white">{note}</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-16 text-center">
        <ButtonLink href="/photography" variant="solid">See the portfolio</ButtonLink>
      </div>
    </section>
  );
}
