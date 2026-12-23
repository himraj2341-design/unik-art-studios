"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ease } from "@/components/ui/Motion";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { navLinks, site } from "@/lib/site";

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return scrolled;
}

export function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  const overFilm = pathname === "/" && !scrolled && !open;
  const dark = pathname === "/films" || overFilm;
  const accent = dark ? "text-gold-pale" : "text-gold-deep";
  const surface = pathname === "/films" ? "bg-night" : "bg-ivory";

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${dark ? "text-ivory" : ""}`}>
      <div
        aria-hidden="true"
        className={`absolute inset-0 border-b transition-opacity duration-500 ${surface} ${dark ? "border-reel" : "border-line"} ${scrolled || open ? "opacity-100" : "opacity-0"}`}
      />
      <div
        className={`relative mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 transition-[padding] duration-500 sm:px-10 xl:px-18 ${scrolled ? "py-3" : "py-5 lg:py-7"}`}
      >
        <Logo dark={dark} />
        <nav aria-label="Main" className="hidden items-center gap-7 text-[0.9375rem] lg:flex">
          {navLinks.map(({ href, label }) => {
            const active = href === pathname;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 transition-colors ${active ? accent : dark ? "hover:text-gold-pale" : "hover:text-gold-deep"}`}
              >
                {label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ duration: 0.4, ease }}
                    className="absolute inset-x-0 bottom-1 h-px bg-current"
                  />
                )}
              </Link>
            );
          })}
          <InstagramLink className={`grid size-11 place-items-center transition-colors ${dark ? "hover:text-gold-pale" : "hover:text-gold-deep"}`} />
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href="/contact" variant="gold">
            Get in touch
          </ButtonLink>
        </div>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center lg:hidden"
        >
          {open ? <X strokeWidth={1.4} className="size-7" /> : <Menu strokeWidth={1.4} className="size-7" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            data-lenis-prevent
            aria-label="Main"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.5, ease }}
            className={`absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto px-5 py-8 sm:px-10 lg:hidden ${surface}`}
          >
            <ul>
              {navLinks.map(({ href, label }, i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease, delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={href === pathname ? "page" : undefined}
                    className={`block py-3 font-display text-4xl ${href === pathname ? `italic ${accent}` : ""}`}
                  >
                    {label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <InstagramLink className="mt-6 -ml-2 grid size-12 place-items-center" />
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function InstagramLink({ className }: { className: string }) {
  if (!site.social.Instagram) return null;
  return (
    <a
      href={site.social.Instagram}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram (opens in a new tab)"
      className={className}
    >
      <InstagramIcon />
    </a>
  );
}
