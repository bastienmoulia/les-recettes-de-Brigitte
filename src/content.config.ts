import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const texte = z.string().trim().min(1);
const temps = z.number().int().nonnegative();

const recettes = defineCollection({
  loader: glob({
    base: './src/content/recettes',
    pattern: '*/index.md',
    generateId: ({ entry }) => {
      const slug = entry.split('/')[0];
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        throw new Error(`Recette ${entry} : nom de dossier invalide (minuscules, chiffres et tirets uniquement).`);
      }
      return slug;
    },
  }),
  schema: ({ image }) => z.object({
    titre: texte,
    description: texte,
    categorie: z.enum(['entree', 'plat', 'dessert']),
    date: z.union([z.iso.date(), z.date()]).transform((date) =>
      typeof date === 'string' ? new Date(`${date}T00:00:00Z`) : date),
    preparation: temps,
    cuisson: temps,
    portions: z.number().int().positive(),
    valeursApproximatives: z.boolean().optional(),
    allergenes: z.array(texte).optional(),
    couverture: image().optional(),
    couvertureAlt: texte.optional(),
    anecdote: texte.optional(),
    brouillon: z.boolean().default(false),
  }).refine(({ couverture, couvertureAlt }) => !couverture || !!couvertureAlt, {
    path: ['couvertureAlt'],
    message: 'Décrivez l’image de couverture dans couvertureAlt.',
  }),
});

const ateliers = defineCollection({
  loader: glob({ base: './src/content/ateliers', pattern: '*.md' }),
  schema: z.object({
    nom: texte,
    date: z.iso.datetime({ local: true, precision: -1 }).refine((date) => !date.endsWith('Z'), {
      message: 'Indiquez la date et l’heure de Paris au format AAAA-MM-JJTHH:mm, sans fuseau.',
    }),
    urlInscription: z.url({ protocol: /^https$/ }),
    brouillon: z.boolean().default(true),
  }),
});

export const collections = { recettes, ateliers };
