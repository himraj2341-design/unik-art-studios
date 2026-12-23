import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import type { ReactNode } from "react";
import { Intro, introScript } from "@/components/intro/Intro";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Cursor } from "@/components/ui/Cursor";
import { MotionProvider } from "@/components/ui/Motion";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  ...pageMetadata("Wedding photography and films", site.description),
  title: {
    default: `${site.name} | Wedding photography and films`,
    template: `%s | ${site.name}`,
  },
  // Set NEXT_PUBLIC_SITE_URL to the real domain when deploying, so link previews find the image.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3300"),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${playfair.variable} ${poppins.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <Intro />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
        </noscript>
        <MotionProvider>
          <Navbar />
          {children}
          <Footer />
          <Cursor />
        </MotionProvider>
      </body>
    </html>
  );
}
