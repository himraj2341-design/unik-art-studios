import { ButtonLink } from "@/components/ui/Button";
import { Star } from "@/components/ui/Logo";
import { formatPrice, type Occasion, type Package } from "@/data/packages";
import { whatsappUrl } from "@/lib/site";

export function PackageCard({ occasion, option }: { occasion: Occasion; option: Package }) {
  const { name, price, summary, includes } = option;
  const featured = name === "Standard";
  const quiet = featured ? "text-muted-dark" : "text-muted";
  const message = `Hello Unik Art Studios, I'd like to ask about the ${occasion.title} ${name} package (${formatPrice(price)}${occasion.unit ? ` ${occasion.unit}` : ""}).`;

  return (
    <article
      className={`flex h-full flex-col px-7 py-10 sm:px-9 ${featured ? "bg-ink text-ivory lg:-my-5 lg:h-[calc(100%+2.5rem)] lg:py-15" : "border border-line bg-white"}`}
    >
      <h3 className="text-2xl italic">{name}</h3>
      <p className={`mt-3 font-display text-[3.25rem] leading-none lining-nums ${featured ? "text-gold-pale" : "text-gold-deep"}`}>
        {formatPrice(price)}
      </p>
      {occasion.unit && <p className={`mt-2 text-sm ${quiet}`}>{occasion.unit}</p>}
      {summary && <p className={`mt-4 leading-relaxed ${quiet}`}>{summary}</p>}
      <ul className={`mt-7 mb-9 space-y-3.5 border-t pt-7 ${featured ? "border-poster" : "border-line"}`}>
        {includes.map(({ item, note }) => (
          <li key={item} className="flex gap-3">
            <Star className={`mt-1.5 size-3 shrink-0 ${featured ? "text-gold-pale" : "text-gold-deep"}`} />
            <span>
              {item}
              {note && <span className={`block text-sm ${quiet}`}>{note}</span>}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-auto grid">
        <ButtonLink href={whatsappUrl(message) ?? "/contact"} variant={featured ? "gold" : "outline"}>
          Ask about {name}
        </ButtonLink>
      </div>
    </article>
  );
}
