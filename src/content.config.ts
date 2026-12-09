import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

/**
 * Colecciones de contenido en markdown (carpeta /content).
 * Bilingüe: un archivo por idioma bajo subcarpeta de locale, ej.
 *   content/cases/es/01.md  +  content/cases/en/01.md
 * Las queries filtran por `locale`. El cuerpo del .md es la prosa larga;
 * el frontmatter (validado por Zod) son los metadatos de cada documento.
 */
const locale = z.enum(['es', 'en'])

// content/about/{es,en}.md → prosa de "Sobre mí"
const about = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/about' }),
  schema: z.object({
    locale
  })
})

// content/cases/{es,en}/*.md → casos de ingeniería (sección Trabajo)
const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/cases' }),
  schema: z.object({
    locale,
    // The visible identifier lives in `code` (entry `id` is derived from the path).
    code: z.string(), // "C/01"
    year: z.string(), // "20XX"
    order: z.number().default(0),
    title: z.string(),
    description: z.string(),
    impactLabel: z.string().optional(), // "Impacto:"
    impact: z.string().optional(), // "00:00 → 00:00"
    pct: z.string().optional(), // "−00%"
    stack: z.array(z.string()).default([])
  })
})

// content/adrs/{es,en}/*.md → decisiones arquitectónicas (sección Decisiones)
const adrs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/adrs' }),
  schema: z.object({
    locale,
    code: z.string(), // "ADR-001"
    order: z.number().default(0),
    title: z.string(),
    status: z.enum(['accepted', 'proposed', 'draft', 'rejected', 'superseded']).default('draft'),
    date: z.string() // "20XX · 00"
  })
})

export const collections = { about, cases, adrs }
