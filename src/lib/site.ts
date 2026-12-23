/**
 * Business details. Text in [BRACKETS] is a placeholder and shows on the site until replaced.
 * Photos and videos are not listed here: see README.md for the folders they go in.
 */
export const site = {
  name: "Unik Art Studios",
  description:
    "Photography and cinematic films for weddings, pre-wedding shoots, baby showers, maternity and family celebrations.",
  sinceYear: "[YEAR]",
  phones: ["+91 79854 70361", "+91 79854 72016"],
  /** Digits only with country code. Turns on WhatsApp for the form and the contact page. */
  whatsapp: "917985470361" as string | null,
  email: "[EMAIL]",
  address: "[STUDIO ADDRESS, CITY]",
  instagramHandle: "unikartstudios",
  /** Full profile links. */
  social: {
    Instagram: "https://www.instagram.com/unikartstudios" as string | null,
    YouTube: null as string | null,
    Facebook: null as string | null,
  },
  /** Where each reel cover on the Films page leads, in order. Covers without a link open the Instagram reels tab. */
  reelLinks: ["https://www.instagram.com/unikartstudios/reel/Df5vfIgPXrB/"],
  reelDays: "[X]",
  deliveryWeeks: "[X]",
};

/** The couple featured on the Photography page. */
export const story = {
  first: "Shivani",
  second: "Gaurav",
  /** City and month, e.g. "Jaipur · February 2026". Hidden while empty. */
  place: "",
  text: "An evening wedding in red and ivory. Shivani walked in under a canopy of flowers, the dancing went on beneath the lights, and there was still time for a quiet minute together under the trees.",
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
