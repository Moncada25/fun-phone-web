# Repository Guidelines

Landing site for **Fun Phone**, a private, open-source Android dialer
([app repository](https://github.com/Moncada25/fun-phone)). Static Astro site deployed to GitHub
Pages at `https://moncada25.github.io/fun-phone-web/`. This is the only instruction file for coding
agents (Claude Code, Codex, Copilot and others read it as `AGENTS.md`). Versions live in `package.json`, `package-lock.json` and `.nvmrc`,
not here.

## Project conventions

- **Base path `/fun-phone-web/`.** Build internal URLs and asset paths with
  `import.meta.env.BASE_URL`; a hard-coded root path breaks on GitHub Pages. Routes use trailing
  slashes (`trailingSlash: 'always'`).
- **Bilingual ES/EN on the client.** Every visible string needs both variants, toggled by the Alpine
  `lang` state in `src/layouts/Base.astro`:
  `<span x-cloak x-show="lang==='es'">…</span><span x-cloak x-show="lang==='en'">…</span>`, or
  `<T es="…" en="…" />` (`src/components/T.astro`), which renders the same pair.
- **Theme.** Dark mode is class-based (`html.dark`, declared with `@custom-variant dark` in
  `src/styles/global.css`). Colors come from the CSS variables (`--ink`, `--paper`, `--flame`,
  `--surface`) exposed through `@theme`; add tokens there rather than ad-hoc CSS or a
  `tailwind.config.*`. Use `.band-dark` for sections that stay dark in both themes.
- **Modules.** `src/data/modules.ts` lists every app module and feeds the menu, the footer, the
  features index and one page per module (`/features/<slug>/`). Each module has a `data-tint`, defined
  in `global.css` for both themes.
- **Demos** in `src/components/home/` reproduce app behavior (backgrounds, T9, spam rules, styles,
  2048). `src/scripts/call-art.ts` is a port of `CallBackgroundArt.kt`: when the app changes, update it.
  Real captures, icons and ringtones come from `npm run import:app-assets`.
- **Motion** must have a still version for `prefers-reduced-motion`.
- **Product copy** lives in `src/data/` (`modules.ts`, `calls.ts`, `style.ts`, `faq.ts`, `site.ts`). The site speaks for
  the app, so check every claim against the app repository (README, PLAY_STORE_LISTING, PRIVACY)
  before changing it.
- **Google Play links** go through `playStoreUrl(content)` in `src/data/play-store.ts`, so each CTA
  carries its own install referrer. Enforced by: `npm run check:discovery`.
- **Service worker.** `scripts/generate-service-worker.mjs` builds it with Workbox after the Astro
  build, so its precache matches `dist/`. Never add a hand-maintained copy under `public/`;
  `npm run check:pwa` verifies the generated precache.
- `dist/` is generated output. Static assets served verbatim live in `public/`.
- `.nvmrc`, `engines.node` and the `node-version` of both workflows stay aligned.

## Commands

- `npm run dev` / `npm run preview`: dev server / serve the built `dist/`.
- `npm run check`: Astro and TypeScript checks.
- `npm run build`: static build plus the Workbox service worker.
- `npm run check:discovery`, `npm run check:pwa`, `npm run check:lighthouse`: the CI gates in
  `.github/workflows/pr-checks.yml` (metadata and install attribution, offline artifacts, and
  Lighthouse and Web Vitals budgets).

## Done

A change is done when:

- `npm run check` and `npm run build` pass, plus the CI gate that covers what changed;
- a visible change works in light and dark mode, in both languages, and on nested routes such as
  `/features/` and `/privacy/`;
- copy matches what the app actually does.

Pushing to `main` deploys to production through `.github/workflows/deploy.yml`, so changes go
through a branch and a pull request. Commit subjects are short imperative sentences without a
prefix, like the recent history. Pull requests list the manual QA that was done (browser, device,
commands) and include before/after screenshots for visual changes.
