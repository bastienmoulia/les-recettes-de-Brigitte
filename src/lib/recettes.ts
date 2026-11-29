import { getCollection, type CollectionEntry } from 'astro:content';

export type Recette = CollectionEntry<'recettes'>;

export const categories = {
  entree: 'Entrées',
  plat: 'Plats',
  dessert: 'Desserts',
} satisfies Record<Recette['data']['categorie'], string>;

export async function recettesPubliees() {
  const recettes = await getCollection('recettes');
  return recettes.filter(({ data }) => !data.brouillon)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}
