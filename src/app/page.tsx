import { FilmCard } from "@/components/films/FilmCard";
import { About } from "@/components/home/About";
import { BehindTheScenes } from "@/components/home/BehindTheScenes";
import { GrowingFilm } from "@/components/home/GrowingFilm";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Process } from "@/components/home/Process";
import { SelectedFrames } from "@/components/home/SelectedFrames";
import { Services } from "@/components/home/Services";
import { ClosingCall } from "@/components/ui/ClosingCall";
import { services } from "@/data/services";
import { getAllFilms, getPhotos, getPhotoSet, getServicePhoto } from "@/lib/media";

export default async function HomePage() {
  const [about, servicePhotos, selected, studio, [film]] = await Promise.all([
    getPhotoSet("about", ["Candid family photo", "Detail photo"]),
    Promise.all(services.map(({ slug, title }) => getServicePhoto(slug, title))),
    getPhotoSet("selected", ["Wedding", "Pre-wedding", "Maternity", "Detail", "Family", "Couple"]),
    getPhotos("studio"),
    getAllFilms(),
  ]);
  return (
    <main>
      <Hero />
      <Marquee />
      <About photos={about} />
      <Services photos={servicePhotos} />
      <section className="py-20 lg:py-28">
        <h2 className="eyebrow mb-8 text-center font-sans">Featured film</h2>
        <GrowingFilm>
          <FilmCard
            film={film ?? { title: "[Bride] & [Groom]", video: null, poster: null }}
            large
            className="h-[88svh] bg-poster"
          />
        </GrowingFilm>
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
