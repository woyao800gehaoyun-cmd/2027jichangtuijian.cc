import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const SECTIONS = [
  'buying-guide',
  'price-guide',
  'traffic-guide',
  'route-guide',
  'protocol-guide',
  'provider-library',
  'client-guide',
  'ai-guide',
  'troubleshooting',
  'purchase-checklist',
] as const;

export type SectionSlug = (typeof SECTIONS)[number];

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    section: z.enum(SECTIONS),
    slug: z.string().optional(),
    categoryLabel: z.string(),
    articleType: z.enum(['pillar', 'guide', 'comparison', 'troubleshooting']).default('guide'),
    publishedDate: z.string(),
    updatedDate: z.string().optional(),
    readingMinutes: z.number().int().positive().optional(),
    featured: z.boolean().default(false),
    issueTag: z.string().optional(),
    primaryKeyword: z.string(),
    keywords: z.array(z.string()).default([]),
    summaryPoints: z.array(z.string()).default([]),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
    relatedSlugs: z.array(z.string()).default([]),
  }),
});

const brandReviews = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/brand-reviews' }),
  schema: z.object({
    brandSlug: z.string(),
    rank: z.number().int().positive(),
    headline: z.string(),
    verdictSummary: z.string(),
    updatedDate: z.string(),
  }),
});

export const collections = { articles, brandReviews };
