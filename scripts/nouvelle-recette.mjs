import { mkdir, readFile, writeFile } from 'node:fs/promises';

const [slug, ...autres] = process.argv.slice(2);
if (!slug || autres.length || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage : pnpm nouvelle-recette <slug> (minuscules, chiffres et tirets uniquement).');
  process.exit(1);
}

const dossier = new URL(`../src/content/recettes/${slug}/`, import.meta.url);
try {
  const modele = await readFile(new URL('../modeles/recette.md', import.meta.url), 'utf8');
  await mkdir(dossier);
  const contenu = modele
    .replace('NOM-DU-DOSSIER', slug)
    .replace('AAAA-MM-JJ', new Date().toISOString().slice(0, 10));
  await writeFile(new URL('index.md', dossier), contenu, { flag: 'wx' });
  console.log(`Brouillon créé : src/content/recettes/${slug}/index.md`);
} catch (erreur) {
  console.error(erreur.code === 'EEXIST' ? `Le dossier « ${slug} » existe déjà ; aucun fichier écrasé.` : erreur.message);
  process.exitCode = 1;
}
