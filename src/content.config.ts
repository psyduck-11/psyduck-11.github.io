import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    idCode: z.string(),
    title: z.string(),
    subtitle: z.string(),
    status: z.enum(['Completed', 'In Progress', 'Research']),
    featured: z.boolean().default(true),
    order: z.number(),
    timeframe: z.string(),
    categories: z.array(z.enum(['Soft Robotics', 'CAD', 'Mechatronics', 'Software'])),
    summary: z.string(),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    coverImage: z.string().optional(),
    specs: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ),
    metrics: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .optional(),
    milestones: z
      .array(
        z.object({
          version: z.string(),
          date: z.string(),
          note: z.string(),
        })
      )
      .optional(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          caption: z.string(),
          type: z.enum(['image', 'video']).default('image'),
        })
      )
      .optional(),
    cadModel: z
      .object({
        src: z.string(),
        caption: z.string().optional(),
        color: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { projects };
