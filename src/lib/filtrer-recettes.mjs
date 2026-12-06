function normaliser(texte) {
  return texte.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('fr').trim();
}

export function correspondAuxFiltres(texte, categorie, recherche, categorieChoisie) {
  return (!categorieChoisie || categorie === categorieChoisie) &&
    normaliser(texte).includes(normaliser(recherche));
}
