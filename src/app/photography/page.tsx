import type { Metadata } from "next";
import { Gallery } from "@/components/gallery/Gallery";
import { Functions } from "@/components/photography/Functions";
import { PhotographyHero } from "@/components/photography/PhotographyHero";
import { ClosingCall } from "@/components/ui/ClosingCall";
import { getFilms, getFunctions, getPhotoSet, getPortfolio } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Photography",
  "Candid, editorial and traditional photography for weddings, pre-wedding shoots, baby showers, maternity and events.",
);

export default async function PhotographyPage() {
  const [collage, portfolio, chapters, [showreel]] = await Promise.all([
    getPhotoSet("photography-hero", ["Photo", "Photo", "Photo"]),
    getPortfolio(),
    getFunctions(),
    getFilms("showreel"),
  ]);
  return (
    <main>
      <PhotographyHero photos={collage} />
      <Functions chapters={chapters} film={{ ...(showreel ?? { video: null, poster: null }), title: "the showreel" }} />
      <Gallery photos={portfolio} />
      <ClosingCall
        title={
          <>
            Your day, <em className="text-silver">kept.</em>
          </>
        }
        button="Check availability"
      />
    </main>
  );
}
