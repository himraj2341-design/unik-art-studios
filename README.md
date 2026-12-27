# Unik Art Studios website

Next.js, TypeScript, Tailwind CSS and Framer Motion. Needs Node 22.18 or newer.

```bash
npm install
npm run dev -- -p 3300     # http://localhost:3300
npm run build              # production build
```

## Adding photos and videos

Drop files into these folders. If one is missing (such as `baby-showers`, `studio` or `highlights`), create it with that name. No code changes are needed: refresh the page while developing, or rebuild for the live site.

| Folder | Where it shows | How many |
|---|---|---|
| `public/images/about` | Home, About section | 2 |
| `public/images/services` | Home, Services (see names below) | 8 |
| `public/images/weddings`, `pre-wedding`, `baby-showers`, `maternity`, `events`, `portraits` | Portfolio gallery | any |
| `public/images/photography-hero` | Portfolio page, top collage (portrait) | 3 |
| `public/images/selected` | Home, Selected frames (scattered prints) | 6 |
| `public/functions/<function>` | Portfolio page, every function: `01-haldi`, `02-mehndi`, `03-engagement`, `04-sangeet`, `05-wedding`, `06-pre-wedding`, `07-maternity`, `08-birthday`, `09-portraits`. A function stays hidden while its folder is empty | 3 or more, plus one silent `film.mp4` with `film.jpg` as its opening frame |
| `public/functions/opening` | Portfolio page, behind the opening words and the end of that section | `film.mp4`, `film.jpg`, `together.jpg` |
| `public/images/contact` | Contact page, collage | 5 |
| `public/images/studio` | Home, Behind the scenes (hidden while empty) | up to 4 |
| `public/images/reels` | Films page, reel covers (vertical); links are `reelLinks` in `src/lib/site.ts` | 3 |
| `public/videos/showreel` | Films page, top | 1 |
| `public/videos/previews` | Short silent loops: `hero.mp4` plays at the top of Home and `hero-tall.mp4` is the same clip framed for phones; the others play behind the film with the same file name | any |
| `public/videos/weddings`, `highlights`, `baby-showers` | Films page; the first one is also on Home | any |

- **Names become captions.** `02-bride-at-haldi.jpg` shows as "Bride at haldi". A number in front sets the order.
- **Services** are matched by name: `wedding-photography`, `wedding-cinematography`, `pre-wedding-photography`,
  `baby-shower-photography`, `maternity-photography`, `event-photography`, `candid-photography`, `cinematic-highlight-films`.
- **Functions:** the words for each one are in `src/data/functions.ts`. In each group of three photos, the first should be portrait and the next two landscape. Any other video in the folder is a whole film with a play button, such as `wedding-teaser.mp4`: add `wedding-teaser.jpg` beside it as the poster and a short `wedding-teaser.mp4` in `public/videos/previews`.
- **Moving previews:** cut 5 to 12 silent seconds from a film at its full resolution, without black bars, and save it in `public/videos/previews` with exactly the same file name as the film.
- **Video posters:** put a photo with the same name next to the video, such as `aisha-kabir.mp4` and `aisha-kabir.jpg`.
- Full-size originals are in `media-originals`, which is not part of the website. Photos in `public` are copies of up to 2560px, compressed without visible loss.
- The Baby Shower service photo is a free Pexels photo (see `media-originals/stock/CREDITS.txt`), not the studio's work.
- The gallery hides an occasion until its folder has photos.
- Keep photos under about 1 MB and films under about 35 MB, so pages load fast and uploads to GitHub stay quick. Originals belong in `media-originals/`, which is not uploaded.
- Photos: JPG, PNG, WebP or AVIF. Videos: MP4 or WebM.

## Business details

Prices and inclusions on the Packages page are in `src/data/packages.ts`.

Edit `src/lib/site.ts`. Text in `[BRACKETS]` is a placeholder and shows on the site until replaced.

The Contact page has no form, because the site has no server. Visitors use WhatsApp, phone or email instead, and the
WhatsApp button appears once `whatsapp` is set in that file.

Set `NEXT_PUBLIC_SITE_URL` to the real domain when deploying so shared links show the preview image.

## Animations

- The logo opening plays once per browser session; any click, key or scroll skips it. Its timing is in the Intro part of `src/app/globals.css`, and `OPENS_AT` in `src/components/ui/Motion.tsx` must match when the page opens.
- Visitors whose device asks for reduced motion get a still version of every section.
