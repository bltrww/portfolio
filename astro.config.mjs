import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://diachenko.io';

export default defineConfig({
  site,
  output: 'static',
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      cssMinify: 'esbuild',
    },
  },
});
