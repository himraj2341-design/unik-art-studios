import { Star } from "@/components/ui/Logo";

const items = ["Weddings", "Pre-wedding", "Baby Showers", "Maternity", "Cinematic Films", "Candid Portraits"];

export function Marquee() {
  return (
    <div className="overflow-hidden bg-ink py-5 text-gold-pale">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 pr-12 font-display text-2xl whitespace-nowrap italic sm:text-[1.875rem]"
              >
                {item} <Star className="size-5" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
