import type { ReactNode } from "react";
import { Reveal } from "./Motion";

export function SectionHeading({
  eyebrow,
  title,
  text,
  dark = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div>
        {eyebrow && <p className={`eyebrow mb-5 ${dark ? "text-gold-pale" : ""}`}>{eyebrow}</p>}
        <h2 className="heading">{title}</h2>
      </div>
      {text && <p className={`max-w-[380px] leading-[1.7] ${dark ? "text-muted-dark" : "text-muted"}`}>{text}</p>}
    </Reveal>
  );
}
