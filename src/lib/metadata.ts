import type { Metadata } from "next";
import { site } from "./site";

/** Title, description and link preview for a page. */
export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} logo` }],
    },
    twitter: { card: "summary_large_image" },
  };
}
