// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output. Cloudflare Workers serves the `dist` folder as static assets (see wrangler.jsonc),
// so no adapter and no Worker script are needed.
export default defineConfig({
  site: 'https://fecamm-landing-practicas.enric-albert-federg.workers.dev',
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: {
    layout: 'constrained',
  },
  build: {
    inlineStylesheets: 'always',
  },
});
