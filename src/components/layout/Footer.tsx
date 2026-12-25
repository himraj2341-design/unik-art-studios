import { Fragment } from "react";
import { ContactLink } from "@/components/ui/ContactLink";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { isPlaceholder, site } from "@/lib/site";

export function Footer() {
  const dot = (
    <span aria-hidden="true" className="hidden sm:inline">
      ·
    </span>
  );
  return (
    <footer className="border-t border-line bg-night text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 text-sm text-muted sm:px-10 lg:flex-row lg:items-center lg:justify-between xl:px-18">
        <div className="text-white">
          <Logo small />
        </div>
        <address className="flex flex-col gap-2 not-italic sm:flex-row sm:flex-wrap sm:gap-x-3">
          {!isPlaceholder(site.address) && (
            <>
              <span>{site.address}</span>
              {dot}
            </>
          )}
          {site.phones.map((phone) => (
            <Fragment key={phone}>
              <ContactLink kind="tel" value={phone} />
              {dot}
            </Fragment>
          ))}
          <ContactLink kind="mailto" value={site.email} />
        </address>
        <SocialLinks className="-ml-3 lg:-mr-3" linkClassName="hover:text-white" />
      </div>
    </footer>
  );
}
