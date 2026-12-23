import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type Service } from "@/data/services";
import type { Photo } from "@/types/gallery";

/** Where each service sits in the 12-column layout, in the order of data/services.ts. */
const layouts: { item: string; photo: string; beside?: "left" | "right" }[] = [
  { item: "lg:col-span-12", photo: "aspect-[3/2] bg-sand-1", beside: "left" },
  { item: "lg:col-span-7", photo: "aspect-video bg-poster text-ivory" },
  { item: "lg:col-span-4 lg:col-start-9", photo: "aspect-[4/5] bg-sand-2" },
  { item: "lg:col-span-4", photo: "aspect-square bg-sand-3" },
  { item: "lg:col-span-4 lg:mt-20", photo: "aspect-[3/4] bg-sand-4" },
  { item: "lg:col-span-4", photo: "aspect-[5/4] bg-sand-1" },
  { item: "lg:col-span-12", photo: "aspect-[16/10] bg-sand-2", beside: "right" },
  { item: "lg:col-span-12", photo: "aspect-[4/3] bg-poster text-ivory sm:aspect-[21/9]" },
];

export function Services({ photos }: { photos: Photo[] }) {
  return (
    <section id="services" className="shell pt-24 lg:pt-36">
      <SectionHeading
        eyebrow="What we do"
        title={
          <>
            Every celebration, <em className="block">every frame.</em>
          </>
        }
        text="One team covering photographs and films, so your story looks the same everywhere it is shared."
      />
      <ul className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-24">
        {services.map((service, i) => (
          <ServiceItem key={service.slug} service={service} photo={photos[i]} layout={layouts[i]} />
        ))}
      </ul>
      <Reveal className="mt-20 text-center">
        <ButtonLink href="/packages" variant="ink">See packages and prices</ButtonLink>
      </Reveal>
    </section>
  );
}

function ServiceItem({
  service: { title, text, cta },
  photo,
  layout: { item, photo: photoClass, beside },
}: {
  service: Service;
  photo: Photo;
  layout: (typeof layouts)[number];
}) {
  const wide = item === "lg:col-span-12";
  return (
    <li className={`group ${item} ${wide ? "sm:col-span-2" : ""} ${beside ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-8" : ""}`}>
      <ImageReveal className={beside === "left" ? "lg:col-span-8" : beside === "right" ? "lg:order-2 lg:col-span-8" : ""}>
        <PhotoFrame
          photo={photo}
          sizes={wide ? "(min-width: 1024px) 860px, 100vw" : "(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"}
          imageClassName="transition-transform duration-1000 ease-out group-hover:scale-104"
          className={photoClass}
        />
      </ImageReveal>
      <Reveal
        className={
          beside
            ? `mt-6 lg:mt-0 ${beside === "left" ? "lg:col-span-4 lg:pl-6" : "lg:order-1 lg:col-span-4"}`
            : wide
              ? "mt-6 gap-10 lg:flex lg:items-baseline lg:justify-between"
              : "mt-6"
        }
      >
        <h3 className={wide ? "text-[2rem] leading-tight lg:text-[2.5rem]" : "text-[1.75rem] leading-tight"}>{title}</h3>
        <p className={`mt-3 max-w-[440px] leading-[1.7] text-muted ${wide && !beside ? "lg:mt-0" : ""}`}>{text}</p>
        <Link
          href={cta.href}
          aria-label={`${cta.label}: ${title}`}
          className={`link-line mt-5 ${wide && !beside ? "lg:mt-0" : ""}`}
        >
          {cta.label}
        </Link>
      </Reveal>
    </li>
  );
}
