# Cinematic Portfolio

[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-support-FFDD00?style=flat&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/ramz) [![Licence: MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE) [![Next.js 16](https://img.shields.io/badge/Next.js-16-6f42c1?logo=nextdotjs&logoColor=white)](https://nextjs.org/) [![Build](https://img.shields.io/github/actions/workflow/status/ramzgrowthlab/cinematic-portfolio/ci.yml?branch=main&label=build)](https://github.com/ramzgrowthlab/cinematic-portfolio/actions/workflows/ci.yml)

A free portfolio website template that tells your career as a scroll story. Visitors fly through a letter of your name, step through your case studies, then watch a 3D car drive to every place you have worked, on a real satellite map.

**[See it live](https://seosearchlight.com/rameez-majeed)** on the portfolio it was made for.

[![Use this template](https://img.shields.io/badge/Use_this_template-1a0f33?style=for-the-badge&logo=github)](https://github.com/ramzgrowthlab/cinematic-portfolio/generate)
[![Deploy with Vercel](https://img.shields.io/badge/Deploy_to_Vercel-1a0f33?style=for-the-badge&logo=vercel)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Framzgrowthlab%2Fcinematic-portfolio)

![The career map: a purple car on a road across a satellite map, with a card describing the current job](docs/images/career.jpg)

| First screen | Case studies |
| --- | --- |
| ![The first screen, with a giant name behind a portrait](docs/images/hero.jpg) | ![A case study panel with a product drawing](docs/images/case-study.jpg) |

| Recommendations | On a phone |
| --- | --- |
| ![Recommendations on one screen, with a list of people and one full quote](docs/images/recommendations.jpg) | ![The career section on a phone, as a list of cards](docs/images/phone.jpg) |

## What you get

- **A zoom through your name.** The first screen flies into a letter and lands in your work.
- **Case studies that stack.** Each one fills the screen, plays a small demo, then opens into its own page.
- **A car that drives your career.** It steers, leans into bends and brakes at every job. You only type the latitude and longitude, and the road draws itself.
- **Recommendations on one screen.** Every quote in full, one person at a time, with no long scroll.
- **A calm version for everyone else.** Phones, small windows and people who prefer less motion get a simple, readable page.
- **The practical parts.** Page titles, share images, a sitemap and a tab icon are made from your details.

There is no database, no sign-in and no tracking.

## Quick start

You need [Node.js](https://nodejs.org/) 20.9 or newer.

1. Press **Use this template** at the top of this page, then **Create a new repository**.
2. Copy your new repository to your computer and start it:

   ```bash
   git clone https://github.com/YOUR-NAME/YOUR-REPOSITORY.git
   cd YOUR-REPOSITORY
   npm install
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000). The page updates while you edit.

## Make it yours

Work through these in order. Most people only need the `content` folder.

### 1. Your details

Open [`content/site.ts`](content/site.ts). The first block holds your name, job title, email, links and headline. Every other list in the file is one section of the page, in the order you see it.

`heroWord` is the giant word on the first screen. Your first name is a good choice, and 3 to 8 letters looks best. The zoom flies through a letter with a straight stem (B, D, E, F, H, I, K, L, M, N, P, R or T), so names that have one work best.

### 2. Your photo and CV

Replace these files in `public/portfolio`, and keep the same file names:

| File | What it is | Good size |
| --- | --- | --- |
| `portrait.webp` | You, with the background removed | 1200 x 1800, transparent |
| `contact.webp` | The picture beside "Let's talk" | 1000 pixels wide, transparent |
| `cv.pdf` | Your CV | Under 1 MB |

No CV to share? Set `cv: ""` and the buttons disappear.

### 3. Your career

Edit `milestones` in `content/site.ts`. To find `lat` and `lon`, right-click a place in Google Maps and the two numbers are at the top of the menu.

```ts
{
  year: "2021",
  period: "2021 - 2023",
  role: "Building the team",
  jobTitle: "Design lead",
  company: "Example Mobility",
  location: "Berlin, Germany",
  text: "The short version.",
  detail: "The longer version, behind Read more.",
  lat: 52.52,
  lon: 13.4,
  via: [[46.8, 18.5]],
  label: { text: "Berlin", side: "right" },
}
```

`via` bends the road on the way to a stop. Leave it out for a gentle curve. If two jobs were in the same city, move one of them by a degree or two so the stops do not overlap.

### 4. Your part of the world

The map covers Europe, the Middle East, India and the northern half of Africa. For anywhere else, cut a new one from NASA's imagery:

```bash
npm run map -- --west -130 --east -60 --south 20 --north 55
```

That example shows North America. The first run downloads a 27 MB original from NASA. Maps that cross the 180 degree line in the Pacific are not supported.

### 5. Your case studies

Edit [`content/case-studies.ts`](content/case-studies.ts). Each entry becomes a panel on the home page and a page at `/work/your-slug`. Choose a `visual` for each:

| `kind` | What it shows |
| --- | --- |
| `screenshot` | A real picture of your work. Usually the best choice |
| `journey` | Steps along a line, ending in a goal |
| `matrix` | A grid with a status in every cell |
| `ranking` | A list with scores |

The drawings are there for work you cannot show. If the data is invented, say so in the caption.

### 6. Recommendations

Edit `testimonials`. Paste the full quote, then copy your favourite part into `highlight`, exactly as it is written in the quote. Ask people before you publish their words or photo.

### 7. Colours and font

The colours are at the top of [`app/globals.css`](app/globals.css), under `.portfolio`. Change `--purple`, `--aqua` and `--indigo-deep` first, because those three set the mood. The car has its own colour: `carPaint` in `content/site.ts`.

To change the font, replace `archivo-variable.woff2` and the `@font-face` block at the top of the same file.

### 8. Remove what you do not need

Delete a section's line from [`app/page.tsx`](app/page.tsx), and its entry in `navItems` in `content/site.ts`.

## Put it online

1. Set `url` in `content/site.ts` to your final address.
2. Push your changes to GitHub.
3. In [Vercel](https://vercel.com/new), import the repository and press **Deploy**. There are no settings to fill in.
4. Add your own domain under **Settings, Domains**.

Any host that runs Next.js works. Vercel is simply the shortest route.

## Before you share it

- [ ] No "example" or "placeholder" text is left. Search the `content` folder for both words.
- [ ] The CV opens, and the email address is right.
- [ ] Everyone you quote has said yes.
- [ ] It reads well on your phone.
- [ ] The credits under the map are still there.

## How it works

| Folder | What is inside |
| --- | --- |
| `content` | Every word, number and place |
| `app` | The pages and the styles |
| `components/sections` | One file per section |
| `components/motion/MotionProvider.tsx` | All scroll scenes, in one commented file |
| `components/three` | The 3D car and the shape behind the skills |
| `scripts/make-map.mjs` | The map maker |

**The car.** Scrolling sets a target on the road. A small spring pulls the car towards it, so it speeds up, slows down and settles. Its direction, steering angle, lean and brake lights all come from that movement and from the curve of the road.

**The two layouts.** Pinned scenes only run in windows at least 1100 pixels wide and 660 pixels high, for people who allow motion. That rule is written once in `globals.css` and once in `MotionProvider.tsx`, and the two must match.

Built with [Next.js](https://nextjs.org/), [React](https://react.dev/), [Three.js](https://threejs.org/), [GSAP](https://gsap.com/) and [Lenis](https://lenis.darkroom.engineering/).

## If something looks wrong

| What you see | What to do |
| --- | --- |
| No car and no zoom, only cards | Make the window larger than 1100 x 660, and check that your system is not set to reduce motion |
| A flat picture of the car instead of the 3D one | The browser has WebGL turned off. The picture is the backup |
| A stop is off the map | Check that `lat` and `lon` are the right way round, or make a map that covers it |
| The highlighted sentence is not bold | `highlight` must match the quote letter for letter |
| Share links show the wrong address | Set `url` in `content/site.ts` |

## Licence and credits

The code is [MIT licensed](LICENSE): use it, change it and share it, for work or for yourself.

The car is based on [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept) by Eric Chadwick, Darmstadt Graphics Group ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), so its credit has to stay if you keep the car. The satellite imagery is NASA Blue Marble. Full list: [THIRD_PARTY.md](THIRD_PARTY.md).

## Made by

[Rameez Majeed](https://seosearchlight.com/rameez-majeed), digital marketing specialist, who builds marketing tools with AI. This template was built with Claude Code.

If it helped you, a star helps other people find it. If you publish a site with it, open an issue with the link, I would love to see it. You can also [buy me a coffee](https://buymeacoffee.com/ramz).
