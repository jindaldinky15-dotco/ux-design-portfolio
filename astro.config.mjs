// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeFigures from './src/plugins/rehype-figures.mjs';

// SITE_URL and BASE_PATH are filled in automatically by the GitHub deploy
// workflow (.github/workflows/deploy.yml). You never need to edit them.
const site = process.env.SITE_URL || 'http://localhost:4321';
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
