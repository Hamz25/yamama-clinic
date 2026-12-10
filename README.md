# Al Yamama Beauty & Dental Clinic: website

The one-page website for **Al Yamama Beauty & Dental Clinic** (اليمامة). It has two languages: English at `/en`, and Arabic at `/ar`, laid out right to left.

It is built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS 4**, **Motion** for animations and **TypeScript**. Packages are installed with **npm**, and the site runs in a **Docker** image.

---

## Contents

1. [Quick start](#1-quick-start)
2. [Scripts](#2-scripts)
3. [Folder structure](#3-folder-structure)
4. [Changing the content (no coding needed)](#4-changing-the-content-no-coding-needed)
5. [How it works](#5-how-it-works)
6. [Docker in detail](#6-docker-in-detail)
7. [Before going live](#7-before-going-live)
8. [Troubleshooting](#8-troubleshooting)

---

## 1. Quick start

### With Docker (recommended)

You only need Docker installed.

```bash
docker compose up --build
```

Open http://localhost:3000. You are sent to `/en` or `/ar` depending on your browser's language.

To use another port, or to set the public address used in links and the sitemap:

```bash
PORT=8080 NEXT_PUBLIC_SITE_URL=https://www.your-domain.com docker compose up --build -d
```

Without Compose:

```bash
docker build -t yamama-website --build-arg NEXT_PUBLIC_SITE_URL=https://www.your-domain.com .
```

```bash
docker run -d -p 3000:3000 --name yamama yamama-website
```

### Without Docker (for development)

You need Node.js 20.9 or newer (22 recommended, see `.nvmrc`).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. Changes to any file show up instantly.

---

## 2. Scripts

| Command             | What it does                                                       |
| ------------------- | ------------------------------------------------------------------ |
| `npm run dev`       | Development server with hot reload                                 |
| `npm run build`     | Production build (pages are generated ahead of time)               |
| `npm start`         | Serves the production build locally                                |
| `npm run typecheck` | Generates route types and checks all TypeScript                    |
| `npm run lint`      | ESLint, with the Next.js and Core Web Vitals rules                 |
| `npm run format`    | Formats every file with Prettier and sorts Tailwind classes        |
| `npm run check`     | Runs typecheck, lint and build in one go (use it before deploying) |

---

## 3. Folder structure

The code keeps four things apart:

- **content**: the words, photos and contact details;
- **logic**: hooks, which hold state and behaviour;
- **UI**: components, which only render what they are given;
- **settings**: the `config` folder.

```
yamama-website/
├── Dockerfile               # 3-stage production image (deps → build → small runner)
├── docker-compose.yml       # one-command build & run
├── next.config.ts           # standalone output, image formats, security & cache headers
├── eslint.config.mjs        # lint rules (Next.js + TypeScript)
├── public/
│   ├── brand/               # logo files (plum + white SVG) for use outside the site
│   └── media/               # ALL photos and videos, one folder per section
│       ├── hero/  whats-new/  results/  services/  reels/  team/
└── src/
    ├── app/                         # ROUTES (Next.js App Router)
    │   ├── [locale]/layout.tsx      # <html lang dir>, fonts, providers, skip link
    │   ├── [locale]/page.tsx        # the page: lists the sections in order
    │   ├── [locale]/not-found.tsx   # 404 page
    │   ├── api/health/route.ts      # GET /api/health, used by the Docker health check
    │   ├── globals.css              # Tailwind + brand colours, fonts, keyframes
    │   ├── icon.svg                 # favicon
    │   ├── manifest.ts  robots.ts  sitemap.ts
    ├── proxy.ts                     # "/" → /en or /ar (cookie, then browser language)
    │
    ├── content/                     # ✏️ EVERYTHING YOU EDIT
    │   ├── locales/en.ts            # English text
    │   ├── locales/ar.ts            # Arabic text
    │   ├── media.ts                 # which photo/video goes where (and how many cards)
    │   ├── site.ts                  # phone, WhatsApp, Instagram, map, section anchors
    │   └── index.ts                 # getDictionary(locale), server-only
    │
    ├── config/ui.ts                 # ⚙️ behaviour settings (navbar thresholds, carousels, motion, volume)
    │
    ├── hooks/                       # 🧠 LOGIC, no markup
    │   ├── useNavbarVisibility.ts   # hide on scroll down / show on scroll up
    │   ├── useCarousel.ts           # index, arrows, dots, swipe
    │   ├── useItemsPerView.ts       # cards per screen size
    │   ├── useBeforeAfter.ts        # comparison slider (pointer + keyboard, RTL aware)
    │   ├── useVolumeControl.ts      # volume, mute, expand on hover/tap, mouse wheel
    │   ├── useLazyVideo.ts          # load videos near the screen, pause off screen
    │   ├── useVideoSeek.ts          # video timeline: progress, click/drag to any second
    │   ├── useMediaProtection.ts    # no right-click save / dragging of photos & videos
    │   ├── useExclusivePlayback.ts  # only one reel plays at a time
    │   ├── useInView.ts  useMediaQuery.ts  useDisclosure.ts  useDirection.ts
    │   └── index.ts
    │
    ├── components/
    │   ├── elements/                # 🧩 REUSABLE PIECES used across sections
    │   │   ├── Button.tsx           # ButtonLink + buttonClass (4 variants)
    │   │   ├── Reveal.tsx           # scroll-in animation wrapper (up/start/end/pop/fade)
    │   │   ├── LazyImage.tsx        # optimised, lazy, fades in
    │   │   ├── MediaCard.tsx        # photo + title on a soft plum shadow
    │   │   ├── CarouselControls.tsx # ‹ • ▬ • › (active dot is wider)
    │   │   ├── VolumeControl.tsx    # the expanding volume button
    │   │   ├── SeekBar.tsx          # YouTube-style timeline under videos
    │   │   ├── Section.tsx  SectionHeader.tsx  Container.tsx
    │   │   ├── LanguageSwitch.tsx  Logo.tsx (inline SVG)  Icon.tsx (icon set)
    │   │   └── index.ts
    │   ├── layout/                  # Navbar, MobileMenu, Footer
    │   └── sections/                # one folder per page section
    │       ├── hero/  whats-new/  results/  services/  reels/  team/  booking/  visit/
    │       └── index.ts
    │
    ├── lib/                         # small pure helpers
    │   ├── i18n.ts                  # locales, direction, language negotiation
    │   ├── contact.ts               # tel:, WhatsApp, Google Maps links
    │   ├── navigation.ts            # which sections the navbar / footer link to
    │   ├── seo.ts                   # metadata + schema.org data
    │   └── cn.ts                    # class-name joiner
    ├── providers/                   # React context: direction (LTR/RTL), Motion setup, MediaGuard
    └── types/content.ts             # the Dictionary type every language must follow
```

**Rule of thumb:**

- **Text, photos and links** go in `content/`.
- **Numbers that control behaviour** go in `config/ui.ts`.
- **How something behaves** goes in `hooks/`.
- **How something looks** goes in `components/`.

---

## 4. Changing the content (no coding needed)

After any change, the development server (`npm run dev`) updates instantly. In Docker, rebuild with `docker compose up --build -d`.

### Text

Edit `src/content/locales/en.ts` and `src/content/locales/ar.ts`. Both follow the same shape, defined in `src/types/content.ts`, so TypeScript warns you if a translation is missing.

Replace every value written in `[BRACKETS]`, such as `[OFFER TITLE]`, `[DOCTOR NAME]` and `[CLINIC ADDRESS]`.

### Phone, WhatsApp, Instagram, map

Edit `src/content/site.ts`:

```ts
contact: {
  phone: '+966 5X XXX XXXX',     // shown as written
  whatsapp: '9665XXXXXXXX',      // digits only, with country code
},
location: {
  mapQuery: 'Al Yamama Beauty & Dental Clinic, Riyadh',   // or '24.7136,46.6753'
  zoom: 15,
},
```

### Photos and videos

All files live in `public/media/<section>/`. The easiest way to change one is to replace the file and keep the same name.

To use a different name, change its path in `src/content/media.ts`.

| Where         | Recommended size                           | Notes                                             |
| ------------- | ------------------------------------------ | ------------------------------------------------- |
| Hero video    | 1920×1080 MP4 (H.264), 10–30 s, under 8 MB | Starts muted (browsers require it)                |
| Hero poster   | 1920×1080 JPG                              | Shown until the video loads                       |
| Before/after  | 800×1000 JPG (4:5), same framing for both  |                                                   |
| Services      | 800×800 JPG (1:1)                          |                                                   |
| Team          | 800×1000 JPG (4:5)                         |                                                   |
| Offers/events | 1280×720 JPG (16:9)                        |                                                   |
| Reels         | 720×1280 MP4 + a JPG poster (9:16)         | Export from Instagram, add `-movflags +faststart` |

You can upload large JPGs: Next.js resizes them and converts them to AVIF/WebP for each screen automatically.

### Add or remove a card (service, result, team member, reel, offer)

1. Add or remove the entry in `src/content/media.ts`, with an `id` and its file paths.
2. Add or remove the text with the **same id** in `en.ts` and `ar.ts`.

TypeScript (`npm run typecheck`) points to anything missing. Carousels and dots adjust on their own.

### Reorder or hide sections

Edit `src/app/[locale]/page.tsx`: move or delete a `<Section />` line.

The navbar links are set in `src/lib/navigation.ts`, as `navbarSections` and `footerSections`.

### Colours and fonts

Brand colours are set once, in the `@theme` block at the top of `src/app/globals.css`. They are used as Tailwind classes, such as `bg-plum`, `text-ink` and `border-line`.

The fonts are **Barlow** (Latin) and **Tajawal** (Arabic), the closest free match to the DIN Next / DIN Next Arabic look in the brand material. They are installed through npm (`@fontsource/*`) and served by the site itself, so no Google Fonts request is made.

### Behaviour settings (`src/config/ui.ts`)

```ts
export const navbarConfig = {
  hideAfter: 500, // px scrolled before scrolling down hides the navbar
  revealAfterScrollUp: 50, // px the visitor must scroll back up to bring it back
  transitionMs: 2000, // how long (ms) it takes to slide + fade out or back in
};

export const mediaConfig = {
  protect: true, // block right-click saving and dragging of photos/videos
};
```

The same file sets:

- how many carousel cards show per screen size;
- the swipe distance;
- the reveal animation's duration, distance and "play once";
- how early videos and the map start loading;
- the starting volume and the volume step.

---

## 5. How it works

### 5.1 Rendering

- `app/[locale]` is a dynamic segment. `generateStaticParams` returns `en` and `ar`, and `dynamicParams = false`. **Both pages are pre-built as static HTML at build time**: fast, cacheable, and nothing is computed per request. Any other path returns 404.
- **Server components by default.** Sections such as `Services.tsx` and `Team.tsx` run on the server only and send plain HTML.
  - Only the interactive parts are client components (`'use client'`): the navbar, carousels, the before/after slider, videos, the volume control and the map loader.
  - Each one receives just the text it needs as props.
- `content/index.ts` imports `server-only`. The full dictionaries never reach the browser, so the Arabic text is not shipped to English visitors and vice versa.

### 5.2 Languages and right-to-left

- **`src/proxy.ts`** runs only on `/`, `/en` and `/ar`. (In Next.js 16, "Proxy" is the new name for Middleware.)
  - `/` redirects to the visitor's last choice, read from the `NEXT_LOCALE` cookie. Without a cookie, it uses the browser's `Accept-Language`.
  - Visiting `/en` or `/ar` saves that choice for a year.
- The layout sets `<html lang dir>`. Arabic pages get `dir="rtl"` and the Tajawal font.
- The layout uses **logical CSS properties** throughout (Tailwind `ms-*`, `me-*`, `start-*`, `end-*`, `text-start`), so one set of components mirrors itself in Arabic. Nothing is duplicated for RTL.
- Things that cannot mirror on their own read the direction from `useDirection()`, which comes from `DirectionProvider`:
  - **carousels** slide the other way;
  - **the before/after slider** measures from the right;
  - **reveal animations** come in from the correct side;
  - **directional icons** are flipped with `rtl:-scale-x-100`.

### 5.3 Motion and lazy loading

| What                | How                                                                                                                                                                                                                                                                                                      |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Text and blocks** | `<Reveal>` (Motion `whileInView`). Content fades and slides in (`up`, `start`, `end`, `pop`, `fade`) when 20% of it enters the screen, with staggered `delay`s. This mirrors the WOW.js / animate.css style (fadeInUp/Left/Right, bounceIn) of the reference site.                                       |
| **Hero text**       | `<Reveal immediate>` plays on load, one line after another.                                                                                                                                                                                                                                              |
| **Photos**          | `<LazyImage>` uses `next/image`: lazy by default, the right size per screen, AVIF/WebP, and a fade-in once downloaded. The hero poster is the one exception (`priority`), because it is the first thing visitors see. Lazy-loading it would make the page _slower_ (it is the Largest Contentful Paint). |
| **Videos**          | `useLazyVideo` gives the `<video>` its `src` only when it is about 300 px from the screen. It pauses videos that leave the screen and resumes them when they return. The hero video loads just after the page paints.                                                                                    |
| **Map**             | `MapEmbed` adds the Google Maps `<iframe>` only when the visitor scrolls near it, and shows a "Loading map…" placeholder until then.                                                                                                                                                                     |
| **Hover effects**   | Plain CSS transitions: lift on offers, slow zoom on photos, button press.                                                                                                                                                                                                                                |
| **Hero**            | A CSS "Ken Burns" slow zoom (`animate-ken-burns`).                                                                                                                                                                                                                                                       |

- Motion is loaded through `LazyMotion` with `domAnimation`, which keeps the bundle small, plus `MotionConfig reducedMotion="user"`.
- Visitors who turn on **Reduce motion** in their system settings get no movement. `globals.css` also shortens all CSS animations for them.
- A `<noscript>` style makes content visible even if JavaScript is off.

### 5.4 Navbar (`hooks/useNavbarVisibility.ts`)

- Listens to `scroll` passively, throttled to one update per animation frame.
- While the page is above `hideAfter` (500 px), the navbar always shows.
- Past that point, scrolling **down** slides it up and fades it out (no clicks while hidden).
- Scrolling **up** by `revealAfterScrollUp` (50 px) from the lowest point brings it back.
- Both hiding and coming back take `transitionMs` (2 seconds) with an ease-in-out curve, so the movement is smooth rather than sudden.
- It stays visible while the phone menu is open, or while keyboard focus is inside it.
- It gains a soft shadow once the page leaves the top.

### 5.5 Carousels (`hooks/useCarousel.ts` + `elements/CarouselControls.tsx`)

- The hook returns:
  - `index`;
  - `canPrev` / `canNext` / `prev` / `next` / `goTo`;
  - `positions` (the number of dots);
  - `trackStyle`;
  - swipe handlers.
- The track moves with one CSS transform: `translateX(index × direction × (100% + gap) / perView)`.
- `useItemsPerView` picks the number of cards per view from media queries:
  - **before/after:** 3 / 2 / 1;
  - **reels:** 4 / 3 / 2.
- Cards outside the view are `inert`, so keyboard users don't tab into hidden cards.
- On touch screens, a horizontal swipe (48 px or more) changes the slide. A click that happens to finish a swipe is ignored.

### 5.6 Before/after slider (`hooks/useBeforeAfter.ts`)

- The "after" photo sits on top of the "before" photo and is clipped with `clip-path: inset(...)`.
- Dragging uses pointer capture, so it works with mouse, touch and pen.
- `touch-action: pan-y` keeps vertical page scrolling working on phones.
- A visually hidden `<input type="range">` gives keyboard (arrow keys) and screen-reader access to the same value.
- Dragging towards the end side reveals more "after": to the right in English, to the left in Arabic.

### 5.7 Volume control (`hooks/useVolumeControl.ts` + `elements/VolumeControl.tsx`)

- **What visitors see:** one round button. On a computer, hovering expands it **upwards** into + / slider / −. On a phone, a tap expands it, and tapping outside closes it.
- **Mouse:**
  - a click on the speaker mutes or unmutes;
  - the mouse wheel over the control changes the volume in 5% steps, using a non-passive wheel listener so the page does not scroll at the same time.
- **Keyboard:** Enter opens the control, then you Tab through +, the slider and −.
- **Volume and mute state:** the first unmute sets 60%, and muting remembers the last volume.
- **Hero film:** autoplays **muted** (browsers block autoplay with sound) and has the same button.
- **Reels:**
  - only a play button shows at first;
  - after a click, the reel plays **with sound**, and the volume button and timeline appear;
  - clicking the video pauses or resumes it;
  - **while paused, the volume button fades away** (it keeps the chosen volume) and the play button returns;
  - starting one reel pauses the others (`useExclusivePlayback`).

### 5.8 Video timeline (`hooks/useVideoSeek.ts` + `elements/SeekBar.tsx`)

Works like YouTube, on the hero film and on every reel:

- A thin line along the bottom shows how much has played. It updates every frame, so it moves smoothly.
- On a computer, hovering makes it thicker, shows a round handle, and shows a label with the time under the pointer (for example `0:12 / 0:30`).
- **Click** anywhere on it to jump to that second, or **drag** to scrub. On phones, touch and drag.
- Keyboard: Tab to it, then use the arrow keys (it is a real `<input type="range">` for screen readers).
- Dragging on the timeline never moves the reels carousel.
- The timeline always runs left → right, also in Arabic, as video timelines do on every major platform.

### 5.9 Photo and video protection (`hooks/useMediaProtection.ts`)

- Every image is rendered with `draggable="false"`, and CSS adds `-webkit-user-drag: none`, `user-select: none` and `-webkit-touch-callout: none` (no "Save image" on long-press on iPhone).
- One document-level listener blocks the right-click menu and drag on any `img`, `video` or `picture`. Text can still be right-clicked and copied as normal.
- Videos use `controlsList="nodownload"` and `disablePictureInPicture`.
- Turn it all off with `mediaConfig.protect = false` in `config/ui.ts`.
- **Limit:** no website can fully stop copying. Screenshots, screen recording and the browser's developer tools still work. These measures remove the easy ways. For valuable photos, also add a small watermark (the clinic logo) to the image files themselves.

### 5.10 SEO, accessibility and security

- **SEO:** each language has its own title, description, keywords, canonical URL and `hreflang` alternates, plus Open Graph and Twitter cards. There is also a sitemap (`/sitemap.xml`), `robots.txt`, a web manifest, and **schema.org** data (`MedicalClinic`, `Dentist`, `BeautySalon`) built from the content files.
- **Accessibility:**
  - a "Skip to content" link;
  - every section labelled by its heading;
  - real buttons and links with labels in both languages;
  - `aria-current` on the active dot and language;
  - visible focus rings;
  - keyboard-operable sliders and volume;
  - large touch targets (44 px tall or more).
- **Security headers** (in `next.config.ts`):
  - `X-Content-Type-Options`;
  - `Referrer-Policy`;
  - `X-Frame-Options`;
  - `Permissions-Policy`;
  - `Strict-Transport-Security`;
  - `poweredByHeader: false`.
- **Caching:**
  - browsers keep `/media` and `/brand` files for a day, then re-check them in the background;
  - optimised images are re-checked every 4 hours and stored in `.next/cache`, which Docker keeps in a volume.

---

## 6. Docker in detail

The `Dockerfile` has three stages:

1. **deps** runs `npm ci` (exact versions from `package-lock.json`), with an npm cache mount for faster rebuilds.
2. **builder** runs `npm run build`. `output: 'standalone'` in `next.config.ts` makes Next.js copy **only** the files the server needs into `.next/standalone`.
3. **runner** is a clean `node:22-alpine` with:
   - the standalone server, `.next/static` and `public/` (no source code and no dev packages);
   - a non-root `nextjs` user;
   - port 3000;
   - a `HEALTHCHECK` that calls `/api/health`;
   - the start command `node server.js`.

`docker-compose.yml`:

- maps the port (`PORT`, default 3000);
- passes `NEXT_PUBLIC_SITE_URL` as a build argument;
- restarts the container unless you stop it;
- runs it **read-only**, with a `/tmp` tmpfs;
- keeps the optimised-image cache in a named volume.

### In production

- Put the container behind a reverse proxy or load balancer that handles HTTPS, such as Nginx, Caddy, Traefik or a cloud load balancer, and forward traffic to port 3000.
- `GET /api/health` returns `{"status":"ok"}` for load-balancer checks.
- `NEXT_PUBLIC_SITE_URL` is read **at build time**. Rebuild the image when the domain changes.

---

## 7. Before going live

- [ ] Replace every `[PLACEHOLDER]` in `content/locales/en.ts`, `ar.ts` and `content/site.ts` (phone, WhatsApp, address, hours, names, offers, durations).
- [ ] Set `location.mapQuery` to the clinic's real name and city, or its coordinates.
- [ ] Replace the placeholder photos and videos in `public/media/` with real ones (keep the file names, or update `media.ts`).
- [ ] Confirm the list of beauty services in `content/media.ts` and both language files.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain and rebuild.
- [ ] Run `npm run check`.

---

## 8. Troubleshooting

| Problem                                      | Fix                                                                                                                                                                                                                           |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Map stays on "Loading map…"                  | The network is blocking `maps.google.com`, or `mapQuery` is empty.                                                                                                                                                            |
| Hero video has no sound                      | Expected: browsers only allow muted autoplay. Use the volume button.                                                                                                                                                          |
| A replaced photo still shows the old version | Optimised copies refresh within 4 hours, and browsers within a day. For an instant change, use a new file name (and update `media.ts`), or clear the cache with `docker compose down -v` then `docker compose up --build -d`. |
| `npm run typecheck` says a key is missing    | A card was added to `media.ts` without its text in `en.ts` / `ar.ts` (or the other way round).                                                                                                                                |
| Docker build fails at `npm ci`               | Run `npm install` once locally so `package-lock.json` matches `package.json`, then rebuild.                                                                                                                                   |
