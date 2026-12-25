import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Motion";
import { isPlaceholder, site } from "@/lib/site";

/** Google map of the studio, drawn in greys to match the site. Appears once `map` is set in lib/site.ts. */
export function StudioMap() {
  if (!site.map) return null;
  return (
    <section className="shell pb-20 lg:pb-30">
      <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="heading">
            Visit <em>the studio</em>
          </h2>
          {!isPlaceholder(site.address) && <p className="mt-4 max-w-[480px] leading-[1.7] text-muted">{site.address}</p>}
        </div>
        <ButtonLink href={site.map.link} variant="outline">
          Get directions
        </ButtonLink>
      </Reveal>
      <iframe
        src={site.map.embed}
        title={`Map showing ${site.name}`}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="mt-10 h-[420px] w-full rounded-3xl border border-line-strong grayscale lg:h-[520px]"
      />
    </section>
  );
}
