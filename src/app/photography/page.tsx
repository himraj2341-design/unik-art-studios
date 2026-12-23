import type { Metadata } from "next";
import { Gallery } from "@/components/gallery/Gallery";
import { FeaturedStory } from "@/components/photography/FeaturedStory";
import { PhotographyHero } from "@/components/photography/PhotographyHero";
import { ClosingCall } from "@/components/ui/ClosingCall";
import { getPhotoSet, getPortfolio } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Photography",
  "Candid, editorial and traditional photography for weddings, pre-wedding shoots, baby showers, maternity and events.",
);

export default async function PhotographyPage() {
  const [collage, portfolio, story] = await Promise.all([
    getPhotoSet("photography-hero", ["Photo", "Photo", "Photo"]),
    getPortfolio(),
    getPhotoSet("story", ["Story photo", "Detail shot", "Detail shot"]),
  ]);
  return (
    <main>
      <PhotographyHero photos={collage} />
      <Gallery photos={portfolio} />
      <FeaturedStory photos={story} />
      <ClosingCall
        title={
          <>
            Your day, <em className="text-gold-pale">kept.</em>
          </>
        }
        button="Check availability"
      />
    </main>
  );
}
