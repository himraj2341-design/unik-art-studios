export type Package = {
  name: "Basic" | "Standard" | "Premium";
  price: number;
  summary?: string;
  includes: { item: string; note?: string }[];
};

export type Occasion = {
  slug: string;
  title: string;
  subtitle: string;
  /** Shown after the price, e.g. "per function". */
  unit?: string;
  packages: Package[];
};

/** Copied from the studio's package posters. */
export const occasions: Occasion[] = [
  {
    slug: "wedding",
    title: "Single-Day Wedding",
    subtitle: "Photography & film",
    packages: [
      {
        name: "Basic",
        price: 25000,
        summary: "Wedding day coverage",
        includes: [
          { item: "Full event video", note: "30 – 50 min" },
          { item: "1 photoframe", note: "Standard size" },
        ],
      },
      {
        name: "Standard",
        price: 40000,
        summary: "Wedding day coverage: photo, video and candid",
        includes: [
          { item: "Traditional long video", note: "Approx. 60 min" },
          { item: "Candid photography", note: "Edited" },
          { item: "2 photoframes & pendrive" },
          { item: "20 sheet album" },
        ],
      },
      {
        name: "Premium",
        price: 70000,
        summary: "Complete wedding day coverage: traditional, candid and cinematic",
        includes: [
          { item: "Traditional long video", note: "Approx. 60 min" },
          { item: "Cinematic film", note: "Approx. 4 – 5 min" },
          { item: "3 cinematic reels", note: "For social media" },
          { item: "Drone coverage", note: "Aerial shots" },
          { item: "Dedicated content creator", note: "Reels, BTS & moments" },
          { item: "Instant reel post", note: "On wedding day" },
          { item: "15 – 20 Insta edit photos", note: "Ready to upload" },
          { item: "50 sheet album" },
          { item: "3 photoframes & pendrive" },
        ],
      },
    ],
  },
  {
    slug: "engagement",
    title: "Engagement",
    subtitle: "Photography & film",
    packages: [
      {
        name: "Basic",
        price: 15000,
        summary: "Still and video coverage",
        includes: [{ item: "Full length video", note: "30 – 40 min" }, { item: "1 photoframe" }],
      },
      {
        name: "Standard",
        price: 25000,
        summary: "Still and video, with candid",
        includes: [
          { item: "Full length video", note: "30 – 40 min" },
          { item: "2 photoframes & pendrive" },
          { item: "All candid photos" },
          { item: "20 sheet album" },
        ],
      },
      {
        name: "Premium",
        price: 40000,
        summary: "Still, video, candid and cinematic",
        includes: [
          { item: "Full length video", note: "30 – 40 min" },
          { item: "3 cinematic reels" },
          { item: "20 Insta edit posts", note: "Ready to upload" },
          { item: "30 sheet album" },
          { item: "3 photoframes & pendrive" },
        ],
      },
    ],
  },
  {
    slug: "haldi-mehndi",
    title: "Haldi & Mehndi",
    subtitle: "Photography, videography, candid and content",
    unit: "per function",
    packages: [
      {
        name: "Basic",
        price: 15000,
        includes: [
          { item: "Traditional photography", note: "1 camera" },
          { item: "Traditional videography", note: "1 camera" },
          { item: "Full event video", note: "Approx. 20 – 30 min" },
        ],
      },
      {
        name: "Standard",
        price: 25000,
        includes: [
          { item: "Photography", note: "1 – 2 cameras" },
          { item: "Videography", note: "1 – 2 cameras" },
          { item: "Candid coverage", note: "Edited" },
          { item: "Full event video", note: "Approx. 30 – 40 min" },
          { item: "15 Insta edit photos", note: "Ready to post" },
        ],
      },
      {
        name: "Premium",
        price: 30000,
        includes: [
          { item: "Photography", note: "Multi-camera" },
          { item: "Videography", note: "Multi-camera" },
          { item: "Cinematic film", note: "Approx. 2 – 3 min" },
          { item: "3 cinematic reels", note: "For social media" },
          { item: "Content creator", note: "Reels, BTS & moments" },
          { item: "Instant reel post", note: "On same day" },
          { item: "20 Insta edit photos", note: "Ready to post" },
        ],
      },
    ],
  },
];

export const paymentTerms = [
  { share: "20%", title: "Advance", text: "To confirm your booking." },
  { share: "60%", title: "On the event day", text: "Mandatory on the day of the wedding or function." },
  {
    share: "20%",
    title: "On final delivery",
    text: "Weddings are handed over on a pendrive, haldi and mehndi digitally.",
  },
];

export const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;
