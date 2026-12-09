// Content collections. Every schema here is mirrored in .pages.yml (Pages CMS):
// if you add, rename or remove a field, change both files or the CMS will save files that fail the build.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Something the briefing marks as PENDENT, or that FECAMM still has to confirm.
// The page shows it with a visible [PENDENT] marker instead of an invented value.
const pendent = z.boolean().default(false);

const temes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/temes' }),
  schema: z.object({
    titol: z.string(),
    resum: z.string().max(220),
    ordre: z.number(),
    color: z.enum(['turquesa', 'nit', 'blau']),
    crida: z.string(),
    enllac: z.string(),
    titolPerValidar: pendent,
  }),
});

const projectes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projectes' }),
  schema: z.object({
    numero: z.number().int().min(1),
    titol: z.string(),
    icona: z.enum(['dona', 'cor', 'persones', 'joc', 'llibre', 'camera', 'dades', 'estrella']),
    resum: z.string().max(200),
    pendent,
    font: z.string().optional(),
  }),
});

const campanyes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/campanyes' }),
  schema: z.object({
    titol: z.string(),
    resum: z.string().max(220),
    activa: z.boolean().default(true),
    ordre: z.number(),
    enllac: z.string().optional(),
    textEnllac: z.string().optional(),
    pendent,
  }),
});

const agenda = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/agenda' }),
  schema: z.object({
    titol: z.string(),
    tipus: z.enum(['noticia', 'activitat']),
    // Without a date the item shows "Data per confirmar"
    data: z.coerce.date().optional(),
    lloc: z.string().optional(),
    resum: z.string().max(240),
    font: z.string().optional(),
    textFont: z.string().optional(),
    oculta: z.boolean().default(false),
  }),
});

// Institutional presence. Only rows with estat "fet" are published (briefing, section 3):
// "indicat de paraula" and "previst" stay in the CMS until someone confirms the date and the act.
const presencia = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/presencia' }),
  schema: z.object({
    institucio: z.string(),
    activitat: z.string(),
    data: z.coerce.date().optional(),
    estat: z.enum(['fet', 'previst', 'verificar']),
    font: z.string(),
    enllacFont: z.string().optional(),
  }),
});

const preguntes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/preguntes' }),
  schema: z.object({
    pregunta: z.string(),
    ordre: z.number(),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    titol: z.string(),
    intro: z.string(),
  }),
});

export const collections = { temes, projectes, campanyes, agenda, presencia, preguntes, legal };
