import Link from "next/link";
import { site } from "@/lib/site";

export const starPath = "M818 632c-10 48-34 74-85 86 51 12 75 36 85 84 10-48 34-72 84-84-50-12-74-38-84-86Z";

/** The three shapes of the logo mark. The last one has the star cut out of it. */
export const markPaths = [
  "M278 635 518 456l6 8v301c0 30 14 49 39 58-25 35-66 55-111 55-96 0-174-78-174-174Z",
  "M566 364 741 224l4 6v402L571 808l-5-2Z",
  "m904 488 6 8 62 424-10 1-295-181 2-7Z",
];

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="278 224 694 697" fill="currentColor" aria-hidden="true" className={className}>
      <path d={markPaths[0]} />
      <path d={markPaths[1]} />
      <path fillRule="evenodd" d={markPaths[2] + starPath} />
    </svg>
  );
}

/** The four-point star cut out of the logo, used as a divider. */
export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="733 632 169 170" fill="currentColor" aria-hidden="true" className={className}>
      <path d={starPath} />
    </svg>
  );
}

export function Logo({ dark = false, small = false }: { dark?: boolean; small?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${site.name}, home`}>
      <LogoMark className={small ? "size-8" : "size-10 sm:size-11"} />
      <span>
        <span
          className={`block font-display leading-tight whitespace-nowrap ${small ? "text-[1.375rem]" : "text-2xl sm:text-[1.75rem]"}`}
        >
          Unik Art <em className={dark ? "text-gold-pale" : "text-gold-deep"}>Studios</em>
        </span>
        {!small && (
          <span className={`block text-[0.6875rem] tracking-[0.25em] uppercase ${dark ? "text-muted-dark" : "text-muted"}`}>
            Since {site.sinceYear}
          </span>
        )}
      </span>
    </Link>
  );
}
