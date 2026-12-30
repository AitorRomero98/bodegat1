import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  posts: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
    schema: ({ image }) => z.object({
      title: z.string(),
      date: z.coerce.date(),
      published: z.boolean().default(false),
      cover: z.preprocess((v) => v || undefined, image().optional()),
    }),
  }),
};
