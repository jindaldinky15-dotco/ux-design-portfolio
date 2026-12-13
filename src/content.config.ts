import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * PROJECTS - one .md file per case study in src/content/projects/
 * The file name becomes the URL: tracto.md -> /work/tracto/
 * Edit them with the visual editor (Pages CMS); images live in src/assets/.
 */
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) => {
    const str = z.string().nullish();
    const section = z.object({
      heading: z.string(),
      text: str,
      images: z
        .array(z.object({ image: image(), alt: z.string().nullish(), caption: str }))
        .nullish(),
      imageLayout: z.enum(['full', 'side-by-side', 'three-across', 'showcase']).nullish(),
      stats: z.array(z.object({ number: z.string(), label: z.string() })).nullish(),
      colors: z.array(z.object({ name: z.string(), hex: z.string() })).nullish(),
      quotes: z.array(z.object({ quote: z.string(), by: str })).nullish(),
      cards: z.array(z.object({ title: z.string(), text: str })).nullish(),
      decisions: z
        .array(
          z.object({
            decision: z.string(),
            why: str,
            image: z.preprocess((v) => v || undefined, image().optional()),
            alt: str,
          }),
        )
        .nullish(),
      screens: z
        .array(z.object({ title: z.string(), image: image(), alt: str, notes: z.array(z.string()) }))
        .nullish(),
      textAfter: str,
      note: z
        .object({ kind: z.enum(['research', 'assumption', 'planned']).nullish(), title: str, text: str })
        .nullish(),
    });
    return z.object({
      title: z.string(),
      headline: z.string(),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string(),
      tags: z.array(z.string()).default([]),
      type: z.enum(['Self-initiated', 'Academic', 'Freelance', 'Professional', 'Team project']),
      context: z.string().nullish(),
      role: z.string(),
      timeline: z.string(),
      platform: z.string().nullish(),
      team: z.string().nullish(),
      tools: z.array(z.string()).default([]),
      statusNote: z.string().nullish(),
      tldr: z.object({
        problem: z.string(),
        did: z.string(),
        outcome: z.string(),
      }),
      order: z.number().default(99),
      draft: z.boolean().default(false),
      sections: z.array(section).default([]),
    });
  },
});

/**
 * WRITING - one small .md file per Medium article in src/content/writing/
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
      readTime: z.string().nullish(),
      cover: z.preprocess((v) => v || undefined, image().optional()),
      coverAlt: z.string().nullish(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects, writing };
