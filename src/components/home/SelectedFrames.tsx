import Link from "next/link";
import { ImageReveal, Reveal } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { Photo } from "@/types/gallery";

const tints = ["bg-sand-1", "bg-sand-2", "bg-sand-3"];

export function SelectedFrames({ photos }: { photos: Photo[] }) {
  return (
    <section className="bg-linen">
      <div className="shell py-24 lg:pt-30 lg:pb-46">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="heading">
            Selected <em>frames</em>
          </h2>
          <Link href="/photography" className="link-line">
            See all work
          </Link>
        </Reveal>
        <ul className="mt-14 grid gap-5 sm:grid-cols-3 lg:gap-6">
          {photos.map((photo, i) => (
            <li key={i} className={i === 1 ? "lg:translate-y-16" : ""}>
              <ImageReveal delay={i * 0.12}>
                <Link href="/photography" className="group block">
                  <PhotoFrame
                    photo={photo}
                    sizes="(min-width: 640px) 33vw, 100vw"
                    imageClassName="transition-transform duration-1000 ease-out group-hover:scale-104"
                    className={`aspect-[3/4] ${tints[i]}`}
                  />
                </Link>
              </ImageReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
