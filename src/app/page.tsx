import { FilmCard } from "@/components/films/FilmCard";
import { About } from "@/components/home/About";
import { BehindTheScenes } from "@/components/home/BehindTheScenes";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Process } from "@/components/home/Process";
import { SelectedFrames } from "@/components/home/SelectedFrames";
import { Services } from "@/components/home/Services";
import { ClosingCall } from "@/components/ui/ClosingCall";
import { Reveal } from "@/components/ui/Motion";
import { services } from "@/data/services";
import { getAllFilms, getPhotos, getPhotoSet, getServicePhoto } from "@/lib/media";

export default async function HomePage() {
  const [[hero], about, servicePhotos, selected, studio, [film]] = await Promise.all([
    getPhotoSet("hero", ["Hero couple photo"]),
    getPhotoSet("about", ["Candid family photo", "Detail photo"]),
    Promise.all(services.map(({ slug, title }) => getServicePhoto(slug, title))),
    getPhotoSet("selected", ["Wedding photo", "Pre-wedding photo", "Maternity photo"]),
    getPhotos("studio"),
    getAllFilms(),
  ]);
  return (
    <main>
      <Hero photo={hero} />
      <Marquee />
      <About photos={about} />
      <Services photos={servicePhotos} />
      <section className="shell py-24 lg:py-30">
        <Reveal>
          <h2 className="eyebrow mb-4 text-center font-sans">Featured film</h2>
          <FilmCard
            film={film ?? { title: "[Bride] & [Groom]", video: null, poster: null }}
            large
            className="aspect-[4/5] bg-poster shadow-lift sm:aspect-[2/1]"
          />
        </Reveal>
      </section>
      <SelectedFrames photos={selected} />
      <BehindTheScenes photos={studio} />
      <Process />
      <ClosingCall
        title={
          <>
            Planning something <em className="text-gold-pale">special?</em>
          </>
        }
        text="Dates fill up early in wedding season. Share yours and we'll reply within a day."
        button="Check availability"
      />
    </main>
  );
}
