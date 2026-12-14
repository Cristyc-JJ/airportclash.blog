import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    h1: z.string(),
    description: z.string(),
    primaryKeyword: z.string(),
    relatedKeywords: z.array(z.string()),
    category: z.enum(['pillar', 'clash', 'comparison', 'network']),
    categoryLabel: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    readingMinutes: z.number(),
    featuredOnHome: z.boolean().default(false),
  }),
});

export const collections = { articles };
