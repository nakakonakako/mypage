import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const diary = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/diary' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().optional(),
  }),
})

export const collections = { diary }
