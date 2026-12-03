// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeFigures from './src/plugins/rehype-figures.mjs';

// The site address is filled in automatically by the host (Vercel sets
// VERCEL_PROJECT_PRODUCTION_URL). You never need to edit these.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL || (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:4321');
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: {
    resolve: { preserveSymlinks: true },
  },
  markdown: {
    rehypePlugins: [rehypeFigures],
  },
});
