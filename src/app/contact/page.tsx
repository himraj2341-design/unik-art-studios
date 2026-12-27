import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { ContactCollage } from "@/components/contact/ContactCollage";
import { StudioMap } from "@/components/contact/StudioMap";
import { ButtonLink } from "@/components/ui/Button";
import { ContactLink } from "@/components/ui/ContactLink";
import { Enter, HeadlineLines } from "@/components/ui/Motion";
import { getPhotoSet } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { isPlaceholder, site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Chat on WhatsApp, call or email the studio to check availability and packages.",
);

const whatsapp = whatsappUrl(`Hello ${site.name}, I'd like to check availability.`);

const details = [
  { icon: Phone, label: "Call us", values: site.phones.map((phone) => <ContactLink key={phone} kind="tel" value={phone} />) },
  { icon: Mail, label: "Email us", values: [<ContactLink key="email" kind="mailto" value={site.email} />] },
  ...(isPlaceholder(site.address) ? [] : [{ icon: MapPin, label: "Visit us", values: [<span key="address">{site.address}</span>] }]),
];

export default async function ContactPage() {
  const photos = await getPhotoSet("contact", ["Photo", "Photo", "Photo", "Photo", "Photo"]);
  return (
    <main>
      <section className="shell grid items-center gap-14 pt-32 pb-20 lg:grid-cols-[1fr_1.2fr] lg:gap-18 lg:pt-44 lg:pb-30">
        <div>
          <Enter>
            <p className="eyebrow">Say hello</p>
          </Enter>
          <h1 className="mt-7 text-[clamp(3.25rem,6.4vw,5.75rem)] leading-[0.98]">
            <HeadlineLines lines={["Let’s tell", <em key="story">your story.</em>]} />
          </h1>
          <Enter delay={0.45}>
            <p className="mt-7 max-w-[440px] text-[1.0625rem] leading-[1.7] text-muted">
              Chat with us on WhatsApp, call or send an email. Tell us your date, city and occasion, and we&apos;ll reply
              with availability and packages.
            </p>
            {whatsapp && (
              <div className="mt-9">
                <ButtonLink href={whatsapp} variant="solid">
                  <MessageCircle className="mr-3 size-5" strokeWidth={1.6} aria-hidden="true" />
                  Chat on WhatsApp
                </ButtonLink>
              </div>
            )}
            <dl className="mt-11 space-y-7 border-t border-line pt-9">
              {details.map(({ icon: Icon, label, values }) => (
                <div key={label} className="grid grid-cols-[auto_1fr] gap-x-5">
                  <Icon className="row-span-2 mt-1 size-5 text-silver" strokeWidth={1.4} aria-hidden="true" />
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="mt-1 flex flex-wrap gap-x-6 gap-y-2 text-lg leading-snug">{values}</dd>
                </div>
              ))}
            </dl>
          </Enter>
        </div>
        <ContactCollage photos={photos} />
      </section>
      <StudioMap />
    </main>
  );
}
