# Cinematic Portfolio

[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-support-FFDD00?style=flat&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/ramz) [![Licence: MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE) [![Next.js 16](https://img.shields.io/badge/Next.js-16-6f42c1?logo=nextdotjs&logoColor=white)](https://nextjs.org/) [![Build](https://img.shields.io/github/actions/workflow/status/ramzgrowthlab/cinematic-portfolio/ci.yml?branch=main&label=build)](https://github.com/ramzgrowthlab/cinematic-portfolio/actions/workflows/ci.yml)

A free portfolio website template that tells your career as a scroll story. Visitors get a hello in eight languages, fly through a letter of your name, step through your case studies, then travel to every place you have worked on a real satellite map. **You choose how they travel: by plane or by car.**

**[See it live](https://seosearchlight.com/rameez-majeed)** on the portfolio it was made for.

[![Use this template](https://img.shields.io/badge/Use_this_template-1a0f33?style=for-the-badge&logo=github)](https://github.com/ramzgrowthlab/cinematic-portfolio/generate)
[![Deploy with Vercel](https://img.shields.io/badge/Deploy_to_Vercel-1a0f33?style=for-the-badge&logo=vercel)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Framzgrowthlab%2Fcinematic-portfolio)

![The template in motion: the welcome screen, the zoom through the name, case studies, the career map by plane and by car, skills, recommendations, contact and the phone view](docs/images/preview.gif)

## Plane or car?

One word in [`content/site.ts`](content/site.ts) decides: `vehicle: "plane"` or `vehicle: "car"`.

| `"plane"` | `"car"` |
| --- | --- |
| ![A pilot in a purple plane flying between two cities on a satellite map](docs/images/career-plane.jpg) | ![A purple 3D car on a road across the same satellite map](docs/images/career-car.jpg) |
| Flies in curves, tilts as it climbs, and turns round when you scroll back. A light picture, easy to replace with your own. | A 3D model that steers, leans into bends and brakes at every job. You can choose the paint. |

## A closer look

| Welcome screen | First screen |
| --- | --- |
| ![The word Hello on a dark purple screen](docs/images/welcome.jpg) | ![A giant name behind a portrait, with a GitHub card and two short claims](docs/images/hero.jpg) |

| Case studies | How you work |
| --- | --- |
| ![A case study panel with a product drawing](docs/images/case-study.jpg) | ![Four rows that light up one by one](docs/images/approach.jpg) |

| Skills and certificates | Recommendations |
| --- | --- |
| ![Skills grouped by discipline, with a slowly turning 3D shape](docs/images/skills.jpg) | ![A list of people beside one full quote](docs/images/recommendations.jpg) |

| Contact | On a phone |
| --- | --- |
| ![The contact section, with quick facts for recruiters](docs/images/contact.jpg) | ![The first screen, career map and job cards on a phone](docs/images/phone.jpg) |

Mira Halden and everything about her is invented, so you can see where your own words go.

## Why it exists

Most portfolios are a list: jobs, logos, links. This one began as the personal site of [Rameez Majeed](https://seosearchlight.com/rameez-majeed), a digital marketing specialist who has worked in India, Oman and the UK. A list did not show that journey, so the page became one.

Three ideas shaped it:

- **Say it plainly.** Every section heading tells a busy recruiter what the section is. The motion supports the words and never replaces them.
- **Show the route.** Where you worked, and in what order, says something a list of dates cannot.
- **Leave nobody out.** Phones, small windows and people who prefer less motion get a calm page with the same content.

It suits designers, marketers, developers, consultants, and anyone whose career has moved between places.

## What you get

- **A hello in eight languages.** It plays once per browser tab, and any click, key or scroll skips it.
- **A zoom through your name.** The first screen flies into a letter and lands in your work.
- **A sidebar that builds itself.** The menu, your two claims and your GitHub card fold into it as people scroll.
- **Case studies that stack.** Each one fills the screen, plays a small demo, then opens into its own page.
- **A map of your career.** You only type the latitude and longitude, and the route draws itself, by air or by road.
- **Recommendations on one screen.** Every quote in full, one person at a time, with no long scroll.
- **The practical parts.** Page titles, share images, a sitemap, a tab icon, a quick menu (Ctrl or Cmd + K) and profile details for search engines are made from your content.

There is no database, no sign-in and no tracking, and the font is served from your own site.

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

`headlines` are the two short claims on the first screen, `greetings` is the welcome screen, and `copy` holds the section headings. Set `github`, `linkedin` or `cv` to `""` to hide it everywhere, and empty `greetings` to switch the welcome screen off.

### 2. Your photo and CV

Replace these files in `public/portfolio`, and keep the same file names:

| File | What it is | Good size |
| --- | --- | --- |
| `portrait.webp` | You, with the background removed | 1200 x 1800, transparent |
| `contact.webp` or `contact-car.webp` | The picture beside "Let's talk". It matches your plane or car | 1000 pixels wide, transparent |
| `cv.pdf` | Your CV | Under 1 MB |

For a head-to-toe photo, set `portraitCrop: "full"`.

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
  label: { text: "Berlin", side: "right" },
}
```

Two optional extras shape the way to a stop:

- **Plane:** `bend: 0.3` makes that flight curve more. `0` is a straight line, and `0.22` is the default.
- **Car:** `via: [[46.8, 18.5]]` takes the road through that point.

If two jobs were in the same city, move one of them by a degree or two so the stops do not overlap.

### 4. Your plane or your car

Set `vehicle` in `content/site.ts` to `"plane"` or `"car"`.

**The car** takes any colour: change `carPaint`.

**The plane** is two pictures of the same size, 720 x 543, on transparent backgrounds: `plane.webp` without its propeller blades, and `plane-propeller.webp` with only the blades. Being separate is what lets them spin.

**Want to be the pilot?** Give an AI image tool a photo of yourself and `plane.webp`, with a request like this:

```text
Redraw this plane with me as the pilot. Match my face, hair and skin tone from my photo.
Keep the same plane, colours, side view and pose, with the nose pointing LEFT.
Keep the whole plane in the frame, on a real transparent background.
No text, shadow or propeller blades.
```

Save the result over `plane.webp` at the same size. If the propeller does not line up, adjust `.plane__propeller` in `app/globals.css`. Only use a photo of yourself, or of someone who has agreed.

### 5. Your part of the world

The map covers Europe, the Middle East, India and the northern half of Africa. For anywhere else, cut a new one from NASA's imagery:

```bash
npm run map -- --west -130 --east -60 --south 20 --north 55
```

That example shows North America. The first run downloads a 27 MB original from NASA. Maps that cross the 180 degree line in the Pacific are not supported.

### 6. Your case studies

Edit [`content/case-studies.ts`](content/case-studies.ts). Each entry becomes a panel on the home page and a page at `/work/your-slug`. Choose a `visual` for each:

| `kind` | What it shows |
| --- | --- |
| `screenshot` | A real picture of your work. Usually the best choice |
| `journey` | Steps along a line, ending in a goal |
| `matrix` | A grid with a status in every cell |
| `ranking` | A list with scores |

The drawings are there for work you cannot show. If the data is invented, say so in the caption.

### 7. Recommendations

Edit `testimonials`. Paste the full quote, then copy your favourite part into `highlight`, exactly as it is written in the quote. Ask people before you publish their words or photo.

### 8. Colours and font

The colours are at the top of [`app/globals.css`](app/globals.css), under `.portfolio`. Change `--purple`, `--aqua` and `--indigo-deep` first, because those three set the mood.

To change the font, replace `archivo-variable.woff2` and the `@font-face` block at the top of the same file.

### 9. Remove what you do not need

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
| `components/motion/vehicles.ts` | How the plane flies and how the car drives |
| `components/three` | The 3D car and the shape behind the skills |
| `scripts/make-map.mjs` | The map maker |

**The plane and the car.** Scrolling sets a target on the route. A small spring pulls the vehicle towards it, so it speeds up, slows down and settles. The plane's tilt, height and direction come from that movement, and so do the car's steering, lean and brake lights. To add a third vehicle, a train or a boat, start in `vehicles.ts`.

**The welcome screen.** A tiny script runs before the page is drawn, so there is no flash of the page behind it.

**The two layouts.** Pinned scenes only run in windows at least 1100 pixels wide and 660 pixels high, for people who allow motion. That rule is written once in `globals.css` and once in `MotionProvider.tsx`, and the two must match.

Built with [Next.js](https://nextjs.org/), [React](https://react.dev/), [Three.js](https://threejs.org/), [GSAP](https://gsap.com/) and [Lenis](https://lenis.darkroom.engineering/).

## If something looks wrong

| What you see | What to do |
| --- | --- |
| No zoom and no moving plane or car, only cards | Make the window larger than 1100 x 660, and check that your system is not set to reduce motion |
| A flat picture of the car instead of the 3D one | The browser has WebGL turned off. The picture is the backup |
| The welcome screen does not play again | It plays once per browser tab. Open a new tab |
| A stop is off the map | Check that `lat` and `lon` are the right way round, or make a map that covers it |
| The highlighted sentence is not bold | `highlight` must match the quote letter for letter |
| Share links show the wrong address | Set `url` in `content/site.ts` |

## Licence and credits

The code is [MIT licensed](LICENSE): use it, change it and share it, for work or for yourself.

The car is based on [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept) by Eric Chadwick, Darmstadt Graphics Group ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), so its credit has to stay if you use the car. The page shows it for you. The pilot and plane are an AI-generated illustration that comes with the template. The satellite imagery is NASA Blue Marble. Full list: [THIRD_PARTY.md](THIRD_PARTY.md).

## Made by

[Rameez Majeed](https://seosearchlight.com/rameez-majeed), digital marketing specialist, who builds marketing tools with AI. This template was built with Claude Code.

If it helped you, a star helps other people find it. If you publish a site with it, open an issue with the link, I would love to see it. You can also [buy me a coffee](https://buymeacoffee.com/ramz).
