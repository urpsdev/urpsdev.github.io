import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { sectorIds } from './data/sectors';

// The build fails with a clear message if an entry in clients.yaml is wrong.
const clients = defineCollection({
  loader: file('src/data/clients.yaml'),
  schema: z
    .object({
      name: z.string().min(2),
      sector: z.enum(sectorIds),
      city: z.string().optional(),
      logo: z.string().optional(),
      featured: z.number().int().positive().optional(),
    })
    .strict(),
});

const jobs = defineCollection({
  loader: file('src/data/jobs.yaml'),
  schema: z
    .object({
      title: z.string().min(2),
      titleHindi: z.string().optional(),
      about: z.string().min(10),
      city: z.string().optional(),
      openings: z.number().int().positive().optional(),
    })
    .strict(),
});

export const collections = { clients, jobs };
