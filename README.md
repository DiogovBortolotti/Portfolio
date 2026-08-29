# Portfolio — Diogo Vieira Bortolotti

Personal portfolio built with React + Vite + Tailwind + Framer Motion. Live data comes from the GitHub API; per-project showcases live in a `.portfolio/` folder inside each repo.

## Stack

- React 18 + Vite 5
- Tailwind CSS (custom IDE/terminal theme)
- Framer Motion (transitions, focus lightbox)
- lucide-react (icons)
- PT/EN i18n (no library, just a context)

## Local development

```bash
npm install
cp .env.example .env   # then fill in VITE_GITHUB_TOKEN (optional)
npm run dev            # http://localhost:5174
```

Without `VITE_GITHUB_TOKEN` the GitHub API works but is rate-limited to 60 requests/hour (a single page load is ~1 request). With a fine-grained personal access token the limit jumps to 5,000/hour. Create one at <https://github.com/settings/tokens> — `Contents: Read-only` is enough for this app.

## Production build

```bash
npm run build          # outputs dist/
npm run preview        # serves dist/ locally for QA
```

The build is ~334 KB JS (104 KB gzip) + 35 KB CSS (6.7 KB gzip).

## Project showcase convention

Each repo on GitHub can ship a `.portfolio/` folder with optional files:

```
your-repo/
└── .portfolio/
    ├── README.md        # renders as markdown in the modal
    ├── cover.png        # cover image
    ├── demo.gif         # first GIF → hover preview, then enters the gallery
    └── screenshot.png   # any other image → part of the gallery
```

The home grid pulls the live repo list from the GitHub API and lazy-loads each repo's `.portfolio/` bundle on hover/click. README detection is case-insensitive.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to <https://vercel.com/new> and import the repository.
3. Vercel auto-detects Vite. Confirm:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add environment variable in the project settings:
   - `VITE_GITHUB_TOKEN` (optional but recommended)
5. Deploy. Every push to `main` triggers a new deployment.

A `vercel.json` is included with sensible defaults (SPA rewrites, clean URLs).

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

## License

MIT — fork it, rename it, ship it.
