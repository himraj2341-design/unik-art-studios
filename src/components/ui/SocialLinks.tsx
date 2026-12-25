import { site } from "@/lib/site";

const icons = {
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" stroke="none" />
    </g>
  ),
  YouTube: (
    <path
      fillRule="evenodd"
      d="M12 4.5c2.9 0 6 .1 7.7.6 1 .3 1.800 1.100 2.100 2.100.4 1.500.5 3.200.5 4.800s-.1 3.300-.5 4.800a3 3 0 0 1-2.100 2.100c-1.700.5-4.800.6-7.700.6s-6-.1-7.700-.6a3 3 0 0 1-2.100-2.100c-.4-1.500-.5-3.200-.5-4.800s.1-3.300.5-4.800a3 3 0 0 1 2.100-2.100c1.700-.5 4.800-.6 7.700-.6ZM9.900 8.700v6.600l5.700-3.300Z"
    />
  ),
  Facebook: (
    <path d="M13.700 22v-8.600h2.900l.5-3.500h-3.400V7.700c0-1 .3-1.700 1.700-1.700h1.800V2.900c-.3 0-1.400-.1-2.600-.1-2.700 0-4.500 1.600-4.500 4.600v2.500H7.100v3.500h3V22Z" />
  ),
};

/** Icon links to the studio's profiles. Profiles without a link are left out. */
export function SocialLinks({ className = "", linkClassName = "" }: { className?: string; linkClassName?: string }) {
  return (
    <ul className={`flex ${className}`}>
      {(Object.keys(icons) as (keyof typeof icons)[]).map((name) => {
        const href = site.social[name];
        return (
          href && (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} (opens in a new tab)`}
                className={`grid size-11 place-items-center transition-colors ${linkClassName}`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5.5">
                  {icons[name]}
                </svg>
              </a>
            </li>
          )
        );
      })}
    </ul>
  );
}
