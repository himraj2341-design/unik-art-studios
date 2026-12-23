import { markPaths, starPath } from "@/components/ui/Logo";

/** Runs before the first paint: skips the intro on later page loads in the same visit, and for reduced motion. */
export const introScript = `try{if(sessionStorage.getItem("intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="seen"}catch{}`;

const words = ["Unik", "Art", "Studios"];

/**
 * Opening animation: the logo draws itself, then the page opens through the star cut out of it.
 * It is plain CSS (see "Intro" in globals.css), so it starts before any script has loaded.
 */
export function Intro() {
  let letter = 0;
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-logo">
        <svg viewBox="0 0 694 697" className="intro-mark">
          <g className="intro-zoom">
            <g transform="translate(-278 -224)">
              <path fillRule="evenodd" className="fill-night" d={`M-30000-30000H30000V30000H-30000Z${starPath}`} />
              <g className="intro-fill fill-gold">
                <path d={markPaths[0]} />
                <path d={markPaths[1]} />
                <path fillRule="evenodd" d={markPaths[2] + starPath} />
              </g>
              <g className="intro-lines">
                {markPaths.map((d) => (
                  <path key={d} d={d} pathLength={1} />
                ))}
              </g>
              <path className="intro-plug" d={starPath} />
              <path className="intro-star" d={starPath} />
            </g>
          </g>
        </svg>
        <p className="intro-name">
          {words.map((word) => (
            <span key={word} className={word === "Studios" ? "text-gold-pale italic" : ""}>
              {[...word].map((char, i) => (
                <span key={i} style={{ animationDelay: `${1.25 + letter++ * 0.035}s` }}>
                  {char}
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
