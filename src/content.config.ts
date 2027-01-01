import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 2026-12 or 2026-12-20. YAML turns full dates into Date objects, so both forms are normalised here.
const day = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
  z.string().regex(/^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/),
);

export const collections = {
  // src/content/entries/<slug>/<language>.md
  entries: defineCollection({
    loader: glob({ pattern: '*/{ku,tr,en}.md', base: './src/content/entries' }),
    schema: z.object({
      title: z.string(),
      titleLang: z.string().optional(), // when the title is not in the language of the text
      short: z.string().optional(),
      opened: day,
      closed: day.optional(),
      summary: z.string().max(160).optional(),
      art: z.enum(['dil', 'sir', 'welat', 'kevan', 'hawar', 'bir', 'uzun', 'nar', 'selah', 'mehdi', 'dut', 'leyla', 'delalim', 'dilber', 'qeyd', 'cizir', 'demqemer', 'gulfiros', 'bilbil', 'segadors', 'serdem', 'bostan', 'kapi']).optional(),
      notes: z.array(z.object({ term: z.string(), lang: z.string(), text: z.string() })).default([]),
      poem: z.boolean().default(false), // the translation opens beside the text
      last: z.array(z.string()).optional(), // closing sentences, set large on a ground of their own
      rights: z.enum(['pending']).optional(), // someone else's text that may not be published yet
      draft: z.boolean().default(false),
    }).refine((e) => !e.closed || e.closed.slice(0, e.opened.length) >= e.opened.slice(0, e.closed.length), 'closed is earlier than opened'),
  }),
  // src/content/entries/<slug>/fa.md: a poem whose own language is none of the three of the site. The language files are then its translations.
  originals: defineCollection({ loader: glob({ pattern: '*/fa.md', base: './src/content/entries' }), schema: z.object({}) }),
};
