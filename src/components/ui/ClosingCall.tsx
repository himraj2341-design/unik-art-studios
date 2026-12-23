import type { ReactNode } from "react";
import { ButtonLink } from "./Button";
import { Reveal } from "./Motion";

export function ClosingCall({ title, text, button }: { title: ReactNode; text?: string; button: string }) {
  return (
    <section className="bg-ink text-ivory">
      <Reveal className="shell py-24 text-center lg:py-28">
        <h2 className="text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[1.05]">{title}</h2>
        {text && <p className="mx-auto mt-6 max-w-[520px] leading-[1.7] text-muted-dark">{text}</p>}
        <div className="mt-8">
          <ButtonLink href="/contact" variant="gold">
            {button}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
