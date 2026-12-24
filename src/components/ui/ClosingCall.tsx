import type { ReactNode } from "react";
import { ButtonLink } from "./Button";
import { Star } from "./Logo";
import { Reveal, ScrollTurn } from "./Motion";

export function ClosingCall({ title, text, button }: { title: ReactNode; text?: string; button: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-night">
      <div aria-hidden="true" className="light-leak" />
      <ScrollTurn className="absolute top-1/2 left-1/2 -z-10 size-[min(150vw,900px)] -translate-1/2 text-coal">
        <Star className="size-full" />
      </ScrollTurn>
      <Reveal className="shell py-32 text-center lg:py-44">
        <h2 className="text-[clamp(3rem,7.4vw,7rem)] leading-[1.05]">{title}</h2>
        {text && <p className="mx-auto mt-6 max-w-[520px] leading-[1.7] text-muted">{text}</p>}
        <div className="mt-8">
          <ButtonLink href="/contact" variant="solid">
            {button}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
