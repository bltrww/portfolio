# Asset and font handoff

## Project media

The nine case galleries contain 49 original Figma composition exports under `public/assets/cases/`.

- Each complete parent composition was exported as PNG at 2×, preserving the Figma canvas ratio, masks, crop, rounded corners, vector overlays, and text.
- Files use neutral numeric names within a project-slug directory; creator names, usernames, camera filenames, and social handles are not exposed in URLs or alt text.
- Intrinsic pixel dimensions and descriptive alt text are recorded in `src/data/projects.ts`.
- `pnpm run check:privacy` is run before and after the production build, and `scripts/check-build.mjs` verifies that all 49 production references resolve.

## Portfolio fonts

The site embeds the official free-for-personal-use OTF files supplied by Pangram Pangram:

- `public/fonts/pp-rader-regular.otf`
- `public/fonts/pp-neue-montreal-regular.otf`

Written permission from the foundry confirms use on this personal, non-commercial portfolio website. Keep the original email and downloaded EULA with the project records. Purchase the appropriate licence before any commercial use or if the site scope changes. WOFF2 may replace the OTF files later for a smaller transfer size, provided it comes from an authorised font package.
