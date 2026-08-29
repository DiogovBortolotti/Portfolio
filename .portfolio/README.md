# Portfolio

Personal portfolio built with React + Vite + Tailwind + Framer Motion. Live data comes from the GitHub API; per-project showcases live in a `.portfolio/` folder inside each repo (this repo is its own first showcase).

## What this is

The site you are looking at. A single-page application with:

- Live GitHub data (`/users/{user}/repos`) for the projects grid
- Per-repo `.portfolio/` bundle for the hover preview and detail modal
- Smooth scroll-reveal animations across six numbered sections (01-06)
- PT/EN toggle persisted in `localStorage`
- IDE/terminal theme — graphite canvas (`#0B0D10`) with terminal-green accent (`#39FF88`)
- Inter (display) + JetBrains Mono (every label, tag, prompt and data line)

## Stack

- React 18 + Vite 5
- Tailwind CSS (custom IDE/terminal theme)
- Framer Motion (transitions, focus lightbox, RAG pipeline animation)
- lucide-react (icons)
- PT/EN i18n without an external library — single context + dictionary

## File map

```
src/
├── App.jsx                     # composition root
├── main.jsx                    # React entrypoint
├── index.css                   # Tailwind layers + component classes
├── components/
│   ├── Background.jsx          # dot grid + parallax glow blobs
│   ├── Navbar.jsx              # sticky nav + PT/EN toggle + mobile menu
│   ├── Hero.jsx                # typing effect + CTAs + social links
│   ├── Marquee.jsx             # infinite tag scroller
│   ├── About.jsx               # avatar + stats + experience + education
│   ├── Stack.jsx               # categorized skill pills with tooltips
│   ├── IARag.jsx               # RAG pipeline animation + project blocks
│   ├── Projects.jsx            # GitHub grid + hover preview + detail modal
│   ├── GitHubStats.jsx         # streak widget + language donut + freelance stat
│   ├── Contact.jsx             # channel directory + "$ contact --send" prompt
│   ├── Footer.jsx              # socials + "exit 0 · portfolio.render()"
│   └── Reveal.jsx              # scroll-reveal wrapper (used everywhere)
├── hooks/
│   ├── useScrollReveal.js      # IntersectionObserver-based reveal trigger
│   └── useMouseParallax.js     # smoothed mouse parallax for the background
├── i18n/
│   └── I18nProvider.jsx        # PT/EN dictionary + localStorage persistence
└── lib/
    ├── github.js               # GitHub API client + language stats
    ├── port.js                 # .portfolio/ bundle fetcher
    └── profile.js              # static profile, stack, experience, education
```

## Local development

```bash
npm install
cp .env.example .env   # fill in VITE_GITHUB_TOKEN (optional)
npm run dev            # http://localhost:5174
```

Without `VITE_GITHUB_TOKEN` the GitHub API works but is rate-limited to 60 requests/hour (a single page load is ~1 request). With a fine-grained personal access token the limit jumps to 5,000/hour. Create one at <https://github.com/settings/tokens> — `Contents: Read-only` is enough.

## Build

```bash
npm run build          # outputs dist/
npm run preview        # serves dist/ locally for QA
```

Build size: ~334 KB JS (104 KB gzip) + 35 KB CSS (6.7 KB gzip).

## Showcasing a project

To make a repo appear as a card on the home grid with a hover preview and detail modal, drop a `.portfolio/` folder in that repo:

```
your-repo/
└── .portfolio/
    ├── README.md        # renders as markdown in the modal
    ├── cover.png        # cover image (optional)
    ├── demo.gif         # first GIF in the folder → hover preview, then enters gallery
    └── screenshot.png   # any other image → part of the gallery
```

The home grid pulls the live repo list from the GitHub API and lazy-loads each repo's `.portfolio/` bundle on hover or click. README detection is case-insensitive.

## Deploy (Vercel)

A `vercel.json` is included at the repo root with sensible defaults (SPA rewrites, clean URLs, immutable cache for `/assets/*`). On Vercel:

1. Import the repository at <https://vercel.com/new>.
2. Framework preset auto-detects as Vite.
3. Build command: `npm run build` · Output: `dist`.
4. Add `VITE_GITHUB_TOKEN` in Settings → Environment Variables (optional but recommended).
5. Deploy. Every push to `main` triggers a new deployment.

## Showcase assets in this folder

| File | Purpose |
|---|---|
| `cover.png` | Static card cover — used as the project thumbnail on the home grid |
| `demo.gif` | Animated demo of the site (hero → sobre → stack → projetos → modal → stats → contato) |
| `projects-grid.png` | Static fallback showing the projects grid |
| `modal-open.png` | Static fallback showing the project detail modal |

The demo GIF above is exactly what visitors see when they hover or click the **Portfolio** card on the live site.

## License

MIT — fork it, rename it, ship it.
