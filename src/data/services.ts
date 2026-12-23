export type Service = {
  /** Also the photo's file name: public/images/services/<slug>.jpg */
  slug: string;
  title: string;
  text: string;
  cta: { label: string; href: string };
};

const enquire = { label: "Book your event", href: "/contact" };

export const services: Service[] = [
  {
    slug: "wedding-photography",
    title: "Wedding Photography",
    text: "Haldi to vidaai, photographed as it unfolds: the rituals, the family and the glances in between.",
    cta: { label: "See the photographs", href: "/photography" },
  },
  {
    slug: "wedding-cinematography",
    title: "Wedding Cinematography",
    text: "A full-length film of the day, with the vows, the music and the voices you will want to hear again.",
    cta: { label: "Watch our films", href: "/films" },
  },
  {
    slug: "pre-wedding-photography",
    title: "Pre-Wedding Photography",
    text: "Destination and city shoots, just the two of you, before the big day begins.",
    cta: { label: "Plan a shoot", href: "/contact" },
  },
  {
    slug: "baby-shower-photography",
    title: "Baby Shower Photography",
    text: "Godh bharai blessings, laughter and all the hands reaching in.",
    cta: enquire,
  },
  {
    slug: "maternity-photography",
    title: "Maternity Photography",
    text: "Unhurried portraits of the wait, at home, in the studio or outdoors.",
    cta: { label: "Book a portrait", href: "/contact" },
  },
  {
    slug: "event-photography",
    title: "Event Photography",
    text: "Birthdays, anniversaries and every reason your family gets together.",
    cta: enquire,
  },
  {
    slug: "candid-photography",
    title: "Candid Photography",
    text: "No posing and no prompting. We watch for the moment and keep it.",
    cta: { label: "See the photographs", href: "/photography" },
  },
  {
    slug: "cinematic-highlight-films",
    title: "Cinematic Highlight Films",
    text: "Your celebration cut down to its best few minutes, ready to share.",
    cta: { label: "Watch our films", href: "/films" },
  },
];
