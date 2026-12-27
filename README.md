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

Tags shown on the project card come from `tags.txt` or `tags.json` inside `.portfolio/` (e.g. `tags.txt` with one line `Python, Django, Docker`), or from a `## Tags` (or `## Tecnologias`) section in `.portfolio/README.md`. When none is present, the site falls back to the repo's GitHub topics or primary language.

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

## File map / Mapa de arquivos

```
src/
├── App.jsx                     # composition root / raiz da composição
├── main.jsx                    # React entrypoint / ponto de entrada do React
├── index.css                   # Tailwind layers + component classes
├── components/
│   ├── Background.jsx          # dot grid + parallax glow blobs
│   ├── Navbar.jsx              # sticky nav + PT/EN toggle + mobile menu
│   ├── Hero.jsx                # typing effect + CTAs + social links
│   ├── Marquee.jsx             # infinite tag scroller / carrossel infinito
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

---

## Versão em português (PT-BR)

### Stack

- React 18 + Vite 5
- Tailwind CSS (tema customizado estilo IDE/terminal)
- Framer Motion (transições, lightbox de foco)
- lucide-react (ícones)
- PT/EN i18n sem biblioteca externa, só context

### Desenvolvimento local

```bash
npm install
cp .env.example .env   # preencha VITE_GITHUB_TOKEN (opcional)
npm run dev            # http://localhost:5174
```

Sem `VITE_GITHUB_TOKEN` a API do GitHub funciona mas fica limitada a 60 requests/hora (cada page load usa ~1 request). Com um Personal Access Token fine-grained o limite sobe pra 5.000/hora. Crie um em <https://github.com/settings/tokens> — `Contents: Read-only` é suficiente.

### Build de produção

```bash
npm run build          # gera dist/
npm run preview        # serve dist/ localmente pra QA
```

Build final: ~334 KB JS (104 KB gzip) + 35 KB CSS (6.7 KB gzip).

### Convenção da pasta `.portfolio/`

Cada repo no GitHub pode ter uma pasta `.portfolio/` com arquivos opcionais:

```
seu-repo/
└── .portfolio/
    ├── README.md        # renderiza como markdown no modal
    ├── cover.png        # imagem de capa
    ├── demo.gif         # primeiro GIF → preview no hover, depois entra na galeria
    └── screenshot.png   # qualquer outra imagem → vira parte da galeria
```

A grid da home puxa a lista de repos ao vivo da API do GitHub e carrega o `.portfolio/` de cada repo sob demanda (no hover ou click). Detecção do README é case-insensitive.

As tags exibidas no card do projeto vêm de um arquivo `tags.txt` ou `tags.json` dentro de `.portfolio/` (ex.: `tags.txt` com uma linha `Python, Django, Docker`), ou de uma seção `## Tags` (ou `## Tecnologias`) no `.portfolio/README.md`. Sem nenhum deles, o site usa as topics do GitHub ou a linguagem principal do repositório.

### Deploy na Vercel

1. Suba o repo pro GitHub.
2. Vá em <https://vercel.com/new> e importe o repositório.
3. A Vercel auto-detecta Vite. Confirme:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Em Settings → Environment Variables adicione (opcional mas recomendado):
   - `VITE_GITHUB_TOKEN`
5. Deploy. Cada push em `main` (ou `master`) dispara um novo deploy.

O `vercel.json` já vem com defaults sensatos (SPA rewrites, URLs limpas, cache imutável dos assets).

### Licença

MIT — faça fork, renomeie, publique.
