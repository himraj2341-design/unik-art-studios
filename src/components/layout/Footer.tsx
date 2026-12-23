import { Fragment } from "react";
import { ContactLink } from "@/components/ui/ContactLink";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/lib/site";

export function Footer() {
  const dot = (
    <span aria-hidden="true" className="hidden sm:inline">
      ·
    </span>
  );
  return (
    <footer className="border-t border-reel bg-night text-ivory">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 text-sm text-muted-dark sm:px-10 lg:flex-row lg:items-center lg:justify-between xl:px-18">
        <div className="text-ivory">
          <Logo dark small />
        </div>
        <address className="flex flex-col gap-2 not-italic sm:flex-row sm:flex-wrap sm:gap-x-3">
          <span>{site.address}</span>
          {dot}
          {site.phones.map((phone) => (
            <Fragment key={phone}>
              <ContactLink kind="tel" value={phone} />
              {dot}
            </Fragment>
          ))}
          <ContactLink kind="mailto" value={site.email} />
        </address>
        <p>
          {Object.entries(site.social).map(([name, href], i) => (
            <Fragment key={name}>
              {i > 0 && " · "}
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-gold-pale">
                  {name}
                </a>
              ) : (
                name
              )}
            </Fragment>
          ))}
        </p>
      </div>
    </footer>
  );
}
