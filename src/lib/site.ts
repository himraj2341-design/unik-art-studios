/**
 * Business details. Text in [BRACKETS] is a placeholder and shows on the site until replaced.
 * Photos and videos are not listed here: see README.md for the folders they go in.
 */
export const site = {
  name: "Unik Art Studios",
  description:
    "Photography and cinematic films for weddings, pre-wedding shoots, baby showers, maternity and family celebrations.",
  sinceYear: "2020",
  phones: ["+91 79854 70361", "+91 79854 72016"],
  /** Digits only with country code. Turns on WhatsApp on the contact page. */
  whatsapp: "917985470361" as string | null,
  email: "info@unikartstudio.com",
  address: "117/Q/483 Sarda Nagar Kanpur Near DNG Grand Gurudev",
  /** The studio on Google Maps: `embed` is drawn on the Contact page, `link` starts directions. No map shows while null. */
  map: {
    embed: "https://www.google.com/maps?q=26.4897289,80.2855301&z=17&hl=en&output=embed",
    link: "https://www.google.com/maps/dir/?api=1&destination=26.4897289,80.2855301",
  } as { embed: string; link: string } | null,
  instagramHandle: "unikartstudios",
  /** Full profile links. */
  social: {
    Instagram: "https://www.instagram.com/unikartstudios" as string | null,
    YouTube: "https://www.youtube.com/@unik_art_studios" as string | null,
    Facebook: "https://www.facebook.com/share/1dr4wAgrTV/" as string | null,
  },
  /** Where each reel cover on the Films page leads, in order. Covers without a link open the Instagram reels tab. */
  reelLinks: [] as string[],
  /** Delivery times, e.g. "7" and "6". The site leaves them out while null. */
  reelDays: null as string | null,
  deliveryWeeks: null as string | null,
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Packages" },
  { href: "/photography", label: "Portfolio" },
  { href: "/films", label: "Films" },
  { href: "/contact", label: "Contact" },
];

/** A WhatsApp chat with the studio with the message already typed, or null without a number. */
export const whatsappUrl = (message?: string) =>
  site.whatsapp && `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const isPlaceholder = (value: string) => value.includes("[");
