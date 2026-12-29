# Chatstat Clone — React + TypeScript + Tailwind

Pixel-perfect 1:1 clone of <https://chatstat-v1.webflow.io/> as a standalone,
runnable source project: **React 18 + TypeScript + Tailwind CSS 3 + Vite**.
All 49 pages (plus the reference 404) are inside the app, every page body is a
true JSX component styled with Tailwind utilities, and the design, copy,
images and animations match the reference.

**Live demo:** https://chatstat-mu.vercel.app

> **Note:** This is an educational clone built to practise pixel-perfect
> front-end development. It is not affiliated with or endorsed by Chatstat.
> The Chatstat name, logo, copy and imagery belong to their respective
> owners.

## Run it

Requires Node.js 18+ (developed/verified on Node 24).

```sh
git clone https://github.com/Noman53/Chatstat.git
cd Chatstat
npm install
npm run dev        # dev server → http://localhost:5173
```

Other scripts:

```sh
npm run build      # typecheck (tsc --noEmit) + production build → dist/
npm run preview    # serve the production build → http://localhost:4173
npm run typecheck  # tsc --noEmit only
```

Deploy the contents of `dist/` to any static host. Routing is hash-based
(see below), so no server rewrite rules are needed.

## Stack

- **React 18.3 + TypeScript 5** — component-based UI, `src/main.tsx` entry.
- **Tailwind CSS 3.4** (PostCSS + Autoprefixer) — design tokens in
  `tailwind.config.js` (reference colours `#29d169` / `#66ce74` / `#2b4030` /
  `#fada4a`, DM Sans + Mark Pro). Preflight is off because elements carry
  their exact reference styles as utilities; breakpoints use arbitrary
  variants matching the reference media queries exactly
  (`max-[991px]`, `max-[767px]`, `max-[479px]`, `min-[1280px]`, …).
- **Vite 6** + `@vitejs/plugin-react` — dev server and production build.
- **Swiper 11.2.10** (testimonial slider) and **Lenis** (smooth scroll) —
  the same classic-script builds the reference site loads, vendored in
  `public/assets/` and exposed as `window.Swiper` / `window.Lenis`
  (typed in `src/globals.d.ts`, used by `src/hooks/`). Swiper's stylesheet
  is vendored at `src/styles/swiper-bundle.min.css` and imported first in
  `src/main.tsx` so the cascade order matches the reference
  (Swiper → Tailwind → animations).

## Project structure

```
chatstat/
├── index.html                  # root HTML, loads Swiper/Lenis + /src/main.tsx
├── package.json                # dependencies + dev/build/preview/typecheck scripts
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js          # design tokens
├── postcss.config.js
├── public/
│   └── assets/                 # 168 self-hosted files: images, icons, logos,
│                               # favicon, swiper-bundle.min.js, lenis.min.js
└── src/
    ├── main.tsx                # entry point (+ stylesheet imports, in order)
    ├── App.tsx                 # hash router, one route per page
    ├── globals.d.ts            # window.Swiper / window.Lenis typings
    ├── pages/                  # 18 page components (see route list)
    ├── components/             # 12 shared components: Header, Footer,
    │                           # NotFound, Buttons, PriceItem, BlogCard,
    │                           # FaqItem, TestimonialCard, LogoMarquee,
    │                           # ArticlePage, LegalPage, RichText
    ├── data/                   # structured content rendered as JSX:
    │                           # articles.ts (23 blog articles),
    │                           # legal.ts (8 legal documents),
    │                           # faq.ts (FAQ tabs/items), blog.ts (blog cards)
    ├── hooks/                  # useInteractions (dropdowns/FAQ/tabs/mobile
    │                           # menu), usePageEffects (scroll reveals, slider,
    │                           # count-up, forms, Paddle pricing), useLenis,
    │                           # useFooterParallax
    └── styles/
        ├── tailwind.css        # Tailwind layers + design tokens + base defaults
        ├── animations.css      # custom CSS Tailwind cannot express: @font-face,
        │                       # scroll-reveal/marquee/menu keyframes, Swiper
        │                       # bullets, select arrow, prefers-reduced-motion
        ├── swiper-bundle.min.css   # vendored Swiper stylesheet
        ├── dm-sans-*.woff2         # self-hosted DM Sans (300–700)
        ├── mark-pro-bold.otf       # self-hosted Mark Pro
        └── youtube-placeholder.svg # Start-Up Guide video placeholder
```

Original Webflow class names are kept alongside the Tailwind utilities as
semantic/JS hooks (dropdowns, tabs, slider, `data-anim` reveals); all visual
styling comes from the utilities.

## Assets / images

All images, icons and logos were downloaded from the reference site's
Webflow CDN and are **self-hosted** in `public/assets/` — nothing is
hotlinked, so the site renders identically even if the reference goes away.
Components reference them with relative paths (`assets/<file>`), which
resolve from the app root in dev, preview and the production build.
Fonts live in `src/styles/` next to `animations.css` (which declares the
`@font-face` rules) and are bundled by Vite.

## Pages / routes

Hash routing (`src/App.tsx`): each page has its own route, e.g.
`#/solutions/parents`, `#/pricing/parents`, `#/blog/<article-slug>`.
49 pages + 404:

**Main pages (18)** — `/` (Home), `/features`,
`/solutions/parents`, `/solutions/schools`,
`/solutions/universities-higher-ed`, `/solutions/workplaces`,
`/solutions/integrators-and-platform-partners`,
`/pricing/parents`, `/pricing/school`, `/pricing/universities`,
`/pricing/workplaces`, `/book-a-meeting`, `/careers-internships`,
`/learn-more/frequently-asked-questions`, `/learn-more/start-up-guide`,
`/learn-more/contact`, `/learn-more/blog`, `/learn-more/our-story`

**Blog articles (23)** — `/blog/<slug>` for each article in
`src/data/articles.ts` (e.g. `/blog/signs-of-cyberbullying-in-teens-a-2026-parent-guide`).

**Legal pages (8)** — `/privacy-policy`, `/cookie-policy`,
`/terms-of-service`, `/legal-notice`, `/sub-processors`, `/ai-disclaimer`,
`/acceptable-use`, `/security`

Any other route renders the reference 404 page (`src/components/NotFound.tsx`).

## Notes / honest deltas

- **Embeds need network:** Book a Meeting embeds the real HubSpot meetings
  iframe (`meetings.hubspot.com/...`) and the Start-Up Guide embeds the real
  YouTube video. Everything else is local.
- **Forms have no backend:** the contact/careers forms compose an email to
  `support@chatstat.com` (`mailto:`) and show the reference success state.
  Wire them to your own form endpoint if you need real submissions.
- **Parent pricing / Paddle:** prices render statically first
  (Essential $12→$10, Complete $20→$15 monthly/annual), then
  `src/hooks/usePageEffects.ts` tries Paddle's public price API for
  localized pricing and silently keeps the static prices if that request
  fails or is blocked. That static fallback is the expected behaviour
  offline.
- **External links** (sign-in/up, health check, app stores, socials) point
  to the real external destinations, exactly like the reference. No page
  links back to `chatstat-v1.webflow.io`.
- `node_modules/` and `dist/` are intentionally not committed —
  `npm install` recreates them.
