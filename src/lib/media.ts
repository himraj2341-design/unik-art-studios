import { existsSync } from "node:fs";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { categories } from "@/data/portfolio";
import { functions } from "@/data/functions";
import type { Chapter, Film, GalleryPhoto, Photo } from "@/types/gallery";

/*
 * Finds the studio's photos and videos in public/ when the site is built.
 * Server only: import it from pages and server components.
 */

const PUBLIC = path.join(process.cwd(), "public");
const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
const VIDEO = /\.(mp4|webm)$/i;

async function list(folder: string, pattern: RegExp) {
  const dir = path.join(PUBLIC, folder);
  if (!existsSync(dir)) return [];
  const files = await readdir(dir);
  return files.filter((file) => pattern.test(file)).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
}

const url = (folder: string, file: string) => `/${folder}/${encodeURIComponent(file)}`;

/** "02-bride-at-haldi.jpg" becomes "Bride at haldi". */
function describe(file: string) {
  const words = path
    .parse(file)
    .name.replace(/^\d+[-_ ]+/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

async function readPhoto(folder: string, file: string): Promise<Photo> {
  const { width = 4, height = 5, orientation = 1 } = await sharp(path.join(PUBLIC, folder, file)).metadata();
  // Phone and camera files are often stored sideways with a rotation flag.
  const sideways = orientation >= 5;
  return {
    src: url(folder, file),
    alt: describe(file),
    width: sideways ? height : width,
    height: sideways ? width : height,
  };
}

export async function getPhotos(name: string): Promise<Photo[]> {
  const folder = `images/${name}`;
  return Promise.all((await list(folder, IMAGE)).map((file) => readPhoto(folder, file)));
}

export const placeholder = (alt: string, width = 4, height = 5): Photo => ({ src: null, alt, width, height });

/** The folder's photos, topped up with placeholders to match the labels given. */
export async function getPhotoSet(name: string, labels: string[]): Promise<Photo[]> {
  const found = await getPhotos(name);
  return labels.map((label, i) => found[i] ?? placeholder(label));
}

export async function getServicePhoto(slug: string, title: string): Promise<Photo> {
  const folder = "images/services";
  const file = (await list(folder, IMAGE)).find((name) => path.parse(name).name === slug);
  return file ? { ...(await readPhoto(folder, file)), alt: title } : placeholder(`${title} photo`);
}

/**
 * The functions that have media, in order. In each folder film.mp4 is the silent banner clip and any other video
 * is a whole film. An image named like a video is its opening frame, and the rest are the photos.
 */
export async function getFunctions(): Promise<Chapter[]> {
  const chapters = await Promise.all(
    functions.map(async (chapter) => {
      const folder = `functions/${chapter.slug}`;
      const [films, images] = await Promise.all([filmsIn(folder), list(folder, IMAGE)]);
      const banner = films.find(({ video }) => video?.endsWith("/film.mp4"));
      const posters = new Set(films.map(({ poster }) => poster));
      return {
        ...chapter,
        photos: await Promise.all(images.filter((image) => !posters.has(url(folder, image))).map((image) => readPhoto(folder, image))),
        clip: banner?.video ? { src: banner.video, poster: banner.poster } : null,
        films: films.filter((film) => film !== banner),
      };
    }),
  );
  return chapters.filter(({ photos, clip, films }) => photos.length > 0 || clip || films.length > 0);
}

/** The photos that are not also in `others`, judged by file size, since copies often have different names. */
export async function withoutCopies(photos: Photo[], others: Photo[]): Promise<Photo[]> {
  const size = async ({ src }: Photo) => (src ? (await stat(path.join(PUBLIC, decodeURIComponent(src)))).size : 0);
  const taken = new Set(await Promise.all(others.map(size)));
  const sizes = await Promise.all(photos.map(size));
  return photos.filter((_, i) => sizes[i] > 0 && !taken.has(sizes[i]));
}

const placeholderShapes = [
  [4, 5], [3, 2], [2, 3], [1, 1], [3, 4],
  [2, 3], [4, 5], [3, 2], [4, 5], [1, 1],
];

/** Every portfolio photo, mixed across categories. Placeholders appear only while there are no photos at all. */
export async function getPortfolio(): Promise<GalleryPhoto[]> {
  const groups = await Promise.all(
    categories.map(async ({ slug }) => (await getPhotos(slug)).map((photo) => ({ ...photo, category: slug }))),
  );
  if (groups.every((group) => group.length === 0)) {
    return placeholderShapes.map(([width, height], i) => {
      const { slug, placeholder: label } = categories[i % categories.length];
      return { ...placeholder(label, width, height), category: slug };
    });
  }
  const longest = Math.max(...groups.map((group) => group.length));
  return Array.from({ length: longest }, (_, i) => groups.flatMap((group) => group[i] ?? [])).flat();
}

/**
 * Videos in a folder. A photo with the same file name is used as the poster,
 * and a clip with the same file name in videos/previews as the moving preview.
 */
async function filmsIn(folder: string): Promise<Film[]> {
  const [videos, images, previews] = await Promise.all([
    list(folder, VIDEO),
    list(folder, IMAGE),
    list("videos/previews", VIDEO),
  ]);
  return videos.map((file) => {
    const poster = images.find((image) => path.parse(image).name === path.parse(file).name);
    return {
      title: describe(file),
      video: url(folder, file),
      poster: poster ? url(folder, poster) : null,
      preview: previews.includes(file) ? url("videos/previews", file) : null,
    };
  });
}

export const getFilms = (name: string) => filmsIn(`videos/${name}`);

export async function getAllFilms(): Promise<Film[]> {
  const groups = await Promise.all(["weddings", "highlights", "baby-showers"].map(getFilms));
  return groups.flat();
}
