import { ImageReveal } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Photo } from "@/types/gallery";

const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

/** Appears once there are photos in public/images/studio. */
export function BehindTheScenes({ photos }: { photos: Photo[] }) {
  if (photos.length === 0) return null;
  return (
    <section className="shell pt-24 lg:pt-32">
      <SectionHeading
        eyebrow="Behind the scenes"
        title={
          <>
            The work <em>behind the frame</em>
          </>
        }
        text="The preparation, the waiting and the people behind the camera."
      />
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        {photos.slice(0, 4).map((photo, i) => (
          <li key={photo.src} className={spans[i]}>
            <ImageReveal delay={(i % 2) * 0.12}>
              <PhotoFrame photo={photo} sizes="(min-width: 640px) 50vw, 100vw" className="h-[320px] bg-sand-1 lg:h-[440px]" />
            </ImageReveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
