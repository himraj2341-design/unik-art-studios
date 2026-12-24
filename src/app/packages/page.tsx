import type { Metadata } from "next";
import { PackageCard } from "@/components/packages/PackageCard";
import { ClosingCall } from "@/components/ui/ClosingCall";
import { Enter, HeadlineLines, Reveal } from "@/components/ui/Motion";
import { occasions, paymentTerms } from "@/data/packages";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Packages",
  "Photography and film packages with prices for single-day weddings, engagements, haldi and mehndi.",
);

export default function PackagesPage() {
  return (
    <main>
      <section className="relative isolate">
        <div aria-hidden="true" className="light-leak" />
        <div className="shell pt-32 pb-16 text-center lg:pt-48 lg:pb-20">
        <h1 className="text-[clamp(3rem,6.4vw,5.75rem)] leading-none">
          <HeadlineLines lines={["Choose how you", <em key="end">want it remembered.</em>]} />
        </h1>
        <Enter delay={0.45}>
          <p className="mx-auto mt-7 max-w-[540px] text-[1.0625rem] leading-[1.7] text-muted">
            Photography and film packages for each celebration, with everything that is included.
          </p>
          <nav aria-label="Occasions" className="mt-9 flex flex-wrap justify-center gap-2.5">
            {occasions.map(({ slug, title }) => (
              <a
                key={slug}
                href={`#${slug}`}
                className="inline-flex min-h-11 items-center border border-line-strong px-5 text-sm transition-colors hover:border-white hover:bg-white hover:text-ink"
              >
                {title}
              </a>
            ))}
          </nav>
        </Enter>
        </div>
      </section>

      {occasions.map((occasion, i) => (
        <section key={occasion.slug} id={occasion.slug} className={i % 2 === 0 ? "bg-coal" : ""}>
          <div className="shell py-20 lg:py-28">
            <Reveal className="text-center">
              <h2 className="heading">{occasion.title}</h2>
              <p className="mt-3 text-muted">{occasion.subtitle}</p>
            </Reveal>
            <ul className="mx-auto mt-12 grid max-w-[520px] gap-5 lg:mt-18 lg:max-w-none lg:grid-cols-3 lg:gap-6">
              {occasion.packages.map((option, n) => (
                <li key={option.name}>
                  <Reveal delay={n * 0.1} className="h-full">
                    <PackageCard occasion={occasion} option={option} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="shell grid gap-12 py-20 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:py-28">
        <Reveal>
          <h2 className="heading">
            Payment <em>terms</em>
          </h2>
        </Reveal>
        <dl className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {paymentTerms.map(({ share, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1} className="border-t border-white pt-6">
              <dt>
                <span className="block font-display text-5xl text-silver lining-nums">{share}</span>
                <span className="mt-4 block text-lg font-medium">{title}</span>
              </dt>
              <dd className="mt-2 text-[0.9375rem] leading-[1.7] text-muted">{text}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <ClosingCall
        title={
          <>
            Found the <em className="text-silver">right one?</em>
          </>
        }
        text="Share your date and city and we'll check availability."
        button="Check availability"
      />
    </main>
  );
}
