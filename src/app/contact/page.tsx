import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { StudioMap } from "@/components/contact/StudioMap";
import { ButtonLink } from "@/components/ui/Button";
import { ContactLink } from "@/components/ui/ContactLink";
import { Enter, HeadlineLines, Reveal } from "@/components/ui/Motion";
import { pageMetadata } from "@/lib/metadata";
import { isPlaceholder, site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Share your date, city and occasion to check availability and packages.",
);

const details = [
  ...site.phones.map((phone) => ({ icon: Phone, value: <ContactLink kind="tel" value={phone} /> })),
  { icon: Mail, value: <ContactLink kind="mailto" value={site.email} /> },
  ...(isPlaceholder(site.address) ? [] : [{ icon: MapPin, value: site.address }]),
];

export default function ContactPage() {
  return (
    <main>
      <section className="shell grid items-start gap-14 pt-32 pb-16 lg:grid-cols-[1fr_1.35fr] lg:gap-18 lg:pt-50 lg:pb-30">
        <div>
          <Enter>
            <p className="eyebrow">Say hello</p>
          </Enter>
          <h1 className="mt-7 text-[clamp(3.25rem,6.4vw,5.75rem)] leading-[0.98]">
            <HeadlineLines lines={["Let’s tell", <em key="story">your story.</em>]} />
          </h1>
          <Enter delay={0.45}>
            <p className="mt-7 max-w-[400px] text-[1.0625rem] leading-[1.7] text-muted">
              Share a few details and we&apos;ll send availability and packages within a day.
            </p>
            <ul className="mt-11 space-y-5 border-t border-line pt-8">
              {details.map(({ icon: Icon, value }, i) => (
                <li key={i} className="flex items-center gap-5">
                  <Icon className="size-5 text-silver" strokeWidth={1.4} aria-hidden="true" />
                  {value}
                </li>
              ))}
            </ul>
          </Enter>
        </div>
        <Enter delay={0.25}>
          <EnquiryForm />
        </Enter>
      </section>
      <StudioMap />
      <section className="bg-coal">
        <Reveal className="shell flex flex-col items-center justify-center gap-8 py-18 sm:flex-row sm:gap-12">
          <h2 className="text-[2.5rem] italic">Prefer to chat?</h2>
          <ButtonLink href={whatsappUrl()} variant="outline">
            Message on WhatsApp
          </ButtonLink>
        </Reveal>
      </section>
    </main>
  );
}
