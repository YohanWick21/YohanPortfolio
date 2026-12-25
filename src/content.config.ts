import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    badge: z.string(),
    order: z.number(),
    minutes: z.number(),
    published: z.string().optional(),
    cover: z.string().optional(),
    coverArticle: z.string().optional(),
    coverAlt: z.string().optional(),
    medium: z.string().optional(),
    /* Page transition into this article: a short name, then leading edge, panel and text colours taken from the cover */
    curtain: z.object({ name: z.string(), colours: z.array(z.string()).length(3) }).optional(),
    cta: z.object({
      title: z.string(),
      text: z.string(),
      primary: z.object({ label: z.string(), href: z.string() }),
      secondary: z.object({ label: z.string(), href: z.string() }).optional(),
    }).optional(),
  }),
});
export const collections = { blog };
