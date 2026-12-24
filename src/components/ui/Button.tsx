import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  solid: "bg-white text-ink hover:bg-silver",
  outline: "border border-white hover:bg-white hover:text-ink",
  ink: "bg-ink text-white hover:bg-tint",
};

export const buttonClass = (variant: keyof typeof styles) =>
  `inline-flex min-h-[50px] items-center justify-center px-8 py-3 text-center text-[0.8125rem] font-semibold tracking-[0.15em] uppercase transition duration-300 active:scale-[0.98] ${styles[variant]}`;

export function ButtonLink({
  href,
  variant,
  children,
}: {
  /** null shows an inactive button, for links the studio has not supplied yet. */
  href: string | null;
  variant: keyof typeof styles;
  children: ReactNode;
}) {
  if (!href) return <span className={buttonClass(variant)}>{children}</span>;
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass(variant)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant)}>
      {children}
    </Link>
  );
}
