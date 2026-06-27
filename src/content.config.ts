import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    tipo: z.enum(['web', 'bio', 'otro']),
    tags: z.array(z.string()),
    url: z.string().optional(),
    repo: z.string().optional(),
    fecha: z.coerce.date(),
    destacado: z.boolean().default(false),
  }),
});

const escritos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/escritos' }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    tags: z.array(z.string()),
    fecha: z.coerce.date(),
    borrador: z.boolean().default(false),
  }),
});

const notas = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notas' }),
  schema: z.object({
    titulo: z.string(),
    tags: z.array(z.string()),
    fecha: z.coerce.date(),
    estado: z.enum(['en-proceso', 'maduro']).default('en-proceso'),
  }),
});

export const collections = { proyectos, escritos, notas };
