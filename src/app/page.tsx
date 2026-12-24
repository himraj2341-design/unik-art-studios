import { FilmCard } from "@/components/films/FilmCard";
import { About } from "@/components/home/About";
import { BehindTheScenes } from "@/components/home/BehindTheScenes";
import { Couples } from "@/components/home/Couples";
import { GrowingFilm } from "@/components/home/GrowingFilm";
import { Hero } from "@/components/home/Hero";
import { Journey } from "@/components/home/Journey";
import { Marquee } from "@/components/home/Marquee";
import { PhotoWall } from "@/components/home/PhotoWall";
import { Process } from "@/components/home/Process";
import { SelectedFrames } from "@/components/home/SelectedFrames";
import { Services } from "@/components/home/Services";
import { ClosingCall } from "@/components/ui/ClosingCall";
import { ButtonLink } from "@/components/ui/Button";
import { ImageReveal } from "@/components/ui/Motion";
import { couples } from "@/data/couples";
import { journey } from "@/data/journey";
import { WALL_PHOTOS } from "@/data/portfolio";
import { services } from "@/data/services";
import type { Film } from "@/types/gallery";
import { getAllFilms, getFilms, getJourney, getPhotos, getPhotoSet, getPortfolio, getServicePhoto, withoutCopies } from "@/lib/media";

const emptyFilm: Film = { title: "[Bride] & [Groom]", video: null, poster: null };

export default async function HomePage() {
  const [about, servicePhotos, selected, studio, [film, ...films], [teaser], chapters, portfolio, couplePhotos] = await Promise.all([
    getPhotoSet("about", ["Candid family photo", "Detail photo"]),
    Promise.all(services.map(({ slug, title }) => getServicePhoto(slug, title))),
    getPhotoSet("selected", ["Wedding", "Pre-wedding", "Maternity", "Detail", "Family", "Couple"]),
    getPhotos("studio"),
    getAllFilms(),
    getFilms("showreel"),
    getJourney(),
    getPortfolio(),
    getPhotoSet("couples", couples.map(({ names }) => names)),
  ]);
  // The showreel is this couple's teaser.
  const journeyFilm = { ...(teaser ?? emptyFilm), title: `${journey.first} & ${journey.second}` };
  // The wall leaves out photos that already hang further down, in Selected frames.
  const wall = (await withoutCopies(portfolio, selected)).slice(0, WALL_PHOTOS);
  return (
    <main>
      <Hero />
      <Marquee />
      <About photos={about} />
      <Journey chapters={chapters} film={journeyFilm} />
      {wall.length === WALL_PHOTOS && <PhotoWall photos={wall} />}
      <Couples photos={couplePhotos} />
      <Services photos={servicePhotos} />
      <section className="py-20 lg:py-28">
        <h2 className="mb-12 text-center text-[clamp(2.25rem,5vw,4.75rem)] leading-tight tracking-[0.06em] uppercase">Latest films</h2>
        <GrowingFilm>
          <FilmCard
            film={film ?? emptyFilm}
            large
            className="h-[88svh] bg-tint"
          />
        </GrowingFilm>
        <ul className="shell mt-6 grid gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-8">
          {[...films.slice(0, 1), journeyFilm].map((item, i) => (
            <li key={item.title}>
              <ImageReveal delay={i * 0.15}>
                <FilmCard film={item} className="aspect-[4/3] bg-tint sm:aspect-video" />
              </ImageReveal>
            </li>
          ))}
        </ul>
        <div className="mt-14 text-center">
          <ButtonLink href="/films" variant="solid">Watch all our films</ButtonLink>
        </div>
      </section>
      <SelectedFrames photos={selected} />
      <BehindTheScenes photos={studio} />
      <Process />
      <ClosingCall
        title={
          <>
            Planning something <em className="text-silver">special?</em>
          </>
        }
        text="Dates fill up early in wedding season. Share yours and we'll reply within a day."
        button="Check availability"
      />
    </main>
  );
}
