import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles');
  return rss({
    title: '机场clash｜2026-2027 机场推荐与 Clash 教程',
    description: '围绕机场品牌档案、套餐价格比较、线路知识与 Clash 使用教程的持续更新订阅源。',
    site: context.site || 'https://airportclash.blog',
    items: articles.map((post) => ({
      title: post.data.h1,
      pubDate: new Date(post.data.publishedAt),
      description: post.data.description,
      link: `/articles/${post.id}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
