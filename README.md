# Kirill Diachenko Portfolio

Static Astro implementation of the portfolio designed in Figma. The production site is configured for `https://diachenko.io` and does not require a server runtime.

## Stack

- Astro 7 with TypeScript-flavoured `.astro` components
- Static HTML generation (`output: 'static'`)
- Plain CSS and small browser-side JavaScript enhancements
- pnpm with a committed lockfile
- Node.js 24
- Git LFS for the 49 original 2× case-gallery PNG files

## Run locally

```bash
git lfs pull
pnpm install --frozen-lockfile
pnpm run dev
```

## Production build

```bash
pnpm run build
```

The generated `dist/` directory is the deployable static site. Run the complete pre-publication check with `pnpm run verify`; it checks privacy rules, rebuilds the site, validates links and required pages, and confirms the production domain. `pnpm run build:portable` remains available as a dependency-free fallback exporter, but it is not the production CI/CD path.

Every push to `main` is automatically verified and published to GitHub Pages by `.github/workflows/deploy-pages.yml`. The production custom domain is `https://diachenko.io`.

## Repository layout

- `src/`, `public/`, `scripts/`, configuration files, `package.json`, and `pnpm-lock.yaml` are source files and must be committed.
- `dist/`, `.astro/`, and `node_modules/` are generated locally and must not be committed.
- `.github/workflows/verify.yml` runs the same locked production verification for pushes and pull requests.

## Content

Projects, ordering, metadata, summaries, and gallery entries live in `src/data/projects.ts`. The site contains nine cases; the removed `Booth for Yandex Ads, 2024` card is intentionally absent. Nova is the final full-width project on the home page.

## Assets and release notes

- PP Rader and PP Neue Montreal are included under the foundry's written permission for this personal, non-commercial portfolio; see `ASSETS.md`.
- All 49 case-gallery compositions are original Figma exports at 2× PNG resolution with neutral filenames.
- The production URL defaults to `https://diachenko.io`; `SITE_URL` can override it for another environment.

See `HOSTING.md` for GitHub and hosting setup.
