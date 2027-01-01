import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.enum(['projects','writing']).default('writing'),
    category: z.string().default('NOTES · SOFTWARE'),
    art: z.enum(['camera','pose','notes','calendar','voice','movies']).default('notes'),
    label: z.string().default('FIELD NOTES'),
    detail: z.string().default('↗  READ'),
    order: z.number().default(0),
    cover: z.string().nullish(),
    draft: z.boolean().default(false),
  }),
});
export const collections = { posts };
