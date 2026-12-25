import { DrawnLine, Reveal } from "@/components/ui/Motion";
import { site } from "@/lib/site";

const steps = [
  {
    numeral: "i.",
    title: "We get to know you",
    text: "Tell us your dates, city and the moments that matter. We plan the coverage around them.",
  },
  {
    numeral: "ii.",
    title: "We shoot, quietly",
    text: "Photographers and filmmakers work together so you can stay present with your people.",
  },
  {
    numeral: "iii.",
    title: "You relive it",
    text: `Reels ${site.reelDays ? `within ${site.reelDays} days` : "first"}, then the edited gallery, album and full film${site.deliveryWeeks ? ` within ${site.deliveryWeeks} weeks` : ""}.`,
  },
];

export function Process() {
  return (
    <section className="shell py-24 lg:py-30">
      <Reveal className="text-center">
        <p className="eyebrow">How it works</p>
        <h2 className="heading mt-5">
          From first call to <em>final film</em>
        </h2>
      </Reveal>
      <ol className="mt-14 grid gap-12 lg:grid-cols-3">
        {steps.map(({ numeral, title, text }, i) => (
          <li key={numeral}>
            <DrawnLine delay={i * 0.35} />
            <Reveal delay={0.2 + i * 0.35} className="pt-8">
              <span aria-hidden="true" className="font-display text-[2.5rem] leading-none text-silver italic">
                {numeral}
              </span>
              <h3 className="mt-5 font-sans text-xl font-medium">{title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-[1.7] text-muted">{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
