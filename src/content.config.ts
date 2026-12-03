import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * PROJECTS — one folder per case study inside src/content/projects/
 * Each folder holds an index.md file plus its images.
 * Copy templates/case-study-template.md to start a new one.
 */
const projects = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      headline: z.string(),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string(),
      tags: z.array(z.string()).default([]),
      type: z.enum(['Self-initiated', 'Academic', 'Freelance', 'Professional', 'Team project']),
      context: z.string().optional(),
      role: z.string(),
      timeline: z.string(),
      platform: z.string().optional(),
      team: z.string().optional(),
      tools: z.array(z.string()).default([]),
      statusNote: z.string().optional(),
      tldr: z.object({
        problem: z.string(),
        did: z.string(),
        outcome: z.string(),
      }),
      order: z.number().default(99),
      draft: z.boolean().default(false),
    }),
});

/**
 * WRITING — one small .md file per Medium article in src/content/writing/
 * Only the details below are needed; the article itself stays on Medium.
 */
const writing = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/writing' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      link: z.string().url(),
      date: z.coerce.date(),
      readTime: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects, writing };
