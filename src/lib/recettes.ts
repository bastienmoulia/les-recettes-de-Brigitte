import { getCollection, type CollectionEntry } from 'astro:content';

export type Recette = CollectionEntry<'recettes'>;

export const categories = {
  entree: 'Entrées',
  plat: 'Plats',
  dessert: 'Desserts',
} satisfies Record<Recette['data']['categorie'], string>;

const videos = import.meta.glob<string>('/src/content/recettes/*/*.mp4', {
  query: '?url&no-inline',
  import: 'default',
});

function fichierVideo(recette: Recette) {
  const nom = recette.data.video?.replace(/^\.\//, '');
  return nom ? `/src/content/recettes/${recette.id}/${nom}` : undefined;
}

export async function videoLocale(recette: Recette) {
  const fichier = fichierVideo(recette);
  return fichier ? videos[fichier]() : undefined;
}

export async function recettesPubliees() {
  const recettes = await getCollection('recettes');
  for (const recette of recettes) {
    const fichier = fichierVideo(recette);
    if (fichier && !Object.hasOwn(videos, fichier)) {
      throw new Error(`Recette « ${recette.id} » : fichier vidéo introuvable (${recette.data.video}).`);
    }
  }
  return recettes.filter(({ data }) => !data.brouillon)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}
