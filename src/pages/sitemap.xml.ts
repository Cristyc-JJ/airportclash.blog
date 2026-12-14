import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { BRANDS } from '../data/brands';
import { TOPICS } from '../data/topics';

const SITE = 'https://airportclash.blog';

export async function GET(_context: APIContext) {
  const articles = await getCollection('articles');

  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'daily' },
    { path: '/airport-recommendation/', priority: '0.95', changefreq: 'weekly' },
    { path: '/brands/', priority: '0.9', changefreq: 'weekly' },
    { path: '/topics/', priority: '0.85', changefreq: 'weekly' },
    { path: '/clash/', priority: '0.9', changefreq: 'weekly' },
    { path: '/plans/', priority: '0.85', changefreq: 'weekly' },
    { path: '/articles/', priority: '0.85', changefreq: 'weekly' },
    { path: '/faq/', priority: '0.85', changefreq: 'weekly' },
    { path: '/about/', priority: '0.5', changefreq: 'monthly' },
    { path: '/privacy/', priority: '0.4', changefreq: 'monthly' },
    { path: '/terms/', priority: '0.4', changefreq: 'monthly' },
    { path: '/disclaimer/', priority: '0.4', changefreq: 'monthly' },
    { path: '/corrections/', priority: '0.4', changefreq: 'monthly' },
    { path: '/changelog/', priority: '0.5', changefreq: 'weekly' },
    { path: '/sitemap/', priority: '0.4', changefreq: 'weekly' },
  ];

  const brandRoutes = BRANDS.map((b) => ({
    path: `/brands/${b.slug}/`,
    lastmod: b.verifiedAt,
    priority: b.isFeaturedPrimary ? '0.95' : '0.8',
    changefreq: 'weekly',
  }));

  const topicRoutes = TOPICS.map((t) => ({
    path: `/topics/${t.slug}/`,
    lastmod: '2026-12-14',
    priority: '0.85',
    changefreq: 'weekly',
  }));

  const articleRoutes = articles.map((a) => ({
    path: `/articles/${a.id}/`,
    lastmod: a.data.updatedAt || a.data.publishedAt || '2026-12-14',
    priority: '0.8',
    changefreq: 'weekly',
  }));

  const allUrls = [
    ...staticRoutes.map((r) => ({ ...r, lastmod: '2026-12-14' })),
    ...brandRoutes,
    ...topicRoutes,
    ...articleRoutes,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${SITE}${u.path}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
