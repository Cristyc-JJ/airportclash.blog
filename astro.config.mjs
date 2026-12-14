import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://airportclash.blog',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/search'),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date('2026-12-14'),
    }),
  ],
  build: {
    format: 'directory',
  },
});
