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
- **Five languages, one route each.** English is at the root and `/es/`, `/pt/`, `/fr/` and `/de/`
  mirror it (`src/pages/[...lang]/`). Write each visible string in Spanish and English next to the
  markup, with `<T es="…" en="…" />` or `t('…', '…')` from `useT(Astro.url)`; PT, FR and DE live in
  `src/i18n/{pt,fr,de}.json`, keyed by the English text. The build fails when one is missing. Use the
  app's own strings (`core/ui/src/main/res/values-*`) for anything the app names. Build internal links
  with `t.url('features/')` so they stay in the language.
- **Theme.** Dark mode is class-based (`html.dark`, declared with `@custom-variant dark` in
  `src/styles/global.css`). Colors come from the CSS variables (`--ink`, `--paper`, `--flame`,
  `--surface`) exposed through `@theme`; add tokens there rather than ad-hoc CSS or a
  `tailwind.config.*`. Use `.band-dark` for sections that stay dark in both themes.
- **Modules.** `src/data/modules.ts` lists every app module and feeds the menu, the footer, the
  features index and one page per module (`/features/<slug>/`). Each module has a `data-tint`, defined
  in `global.css` for both themes.
- **App screens are recreated, not captured,** wherever people can touch them (`src/components/home/`,
  `src/components/app/`). They share `src/styles/app-ui.css`, measured in `cqw` of the phone (100cqw is
  427 dp), and must match the Compose code: same texts, order, sizes and gestures (the answer circle
  acts only at the end of its travel, as in `IncomingSwipePolicy.kt`). `src/scripts/call-art.ts` ports
  `CallBackgroundArt.kt` and `src/scripts/accent.ts` ports `AccentPalette.kt`: when the app changes,
  update them. Module pages use the animated drawings of
  `ToolVignette.astro`, never captures. Icons, contacts and ringtones come from `npm run import:app-assets`.
- **Promo video.** `public/assets/video/` holds web copies in five languages and two formats. The film
  is rendered from the built site, so re-render it when a demo changes noticeably.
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
