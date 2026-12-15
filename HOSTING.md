# Publishing `diachenko.io`

The project is a fully static Astro site. It needs no application server, database, API keys, or persistent runtime. Any static host that can build a private GitHub repository and publish `dist/` is sufficient.

## Recommended setup: private GitHub + Cloudflare Pages

Cloudflare Pages can connect directly to a private GitHub repository, build every push to `main`, create preview deployments for other branches and pull requests, and attach `diachenko.io` as a custom domain.

The original case imagery is stored with Git LFS. Ensure the hosting provider pulls Git LFS objects during checkout; the included GitHub Actions workflow already does this with `lfs: true`.

Create a private repository and push this project as its repository root. Do not commit `dist/`, `node_modules/`, `.astro/`, or `.env`.

Use these Pages settings:

- Production branch: `main`
- Framework preset: `Astro` (or no preset with the values below)
- Build command: `pnpm run build`
- Build output directory: `dist`
- Root directory: `/`
- Environment variable: `SITE_URL=https://diachenko.io`
- Node version: `24` (also declared in `.node-version` and `package.json`)

After the first successful deployment, add both `diachenko.io` and, optionally, `www.diachenko.io` in the hosting dashboard. Make the apex domain canonical and redirect `www` to it. Follow the DNS records shown by the host; do not guess or pre-create records before the project supplies its target.

Every later push to `main` will trigger a new production build. Pull requests remain verifiable through the included GitHub Actions workflow and can receive hosting preview URLs.

## Local production verification

```bash
pnpm install --frozen-lockfile
ASTRO_TELEMETRY_DISABLED=1 SITE_URL=https://diachenko.io pnpm run verify
```

The actual production build command is `pnpm run build`. The more comprehensive `pnpm run verify` command should be used before pushing a release.

The `SITE_URL` value is used for canonical URLs, Open Graph data, `robots.txt`, and `sitemap.xml`.

## Common host settings

- Build command: `pnpm run build`
- Publish directory: `dist`
- Node version: `24`
- Environment variable: `SITE_URL=https://diachenko.io`

## GitHub Pages alternative

GitHub Pages also supports the domain and static output. For a private repository it requires a GitHub plan that includes Pages for private repositories. Cloudflare Pages avoids making the repository public and provides direct Git-based previews without adding deployment credentials to the repository.

## Before production

- The 49 original Figma gallery compositions are included and verified; no visible asset placeholders remain.
- Keep the personal portfolio non-commercial while it uses the included free-for-personal-use PP Rader and PP Neue Montreal files; purchase the appropriate licence before commercial use.
- Review the draft Nova Wallet summary.
- Confirm the final DNS records and HTTPS redirect after connecting the hosting project.
