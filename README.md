# Les recettes de Brigitte

Site statique en français pour partager des recettes familiales et annoncer des ateliers cuisine.

Le thème clair ou sombre suit automatiquement les préférences de l’appareil. L’impression des recettes reste en clair.

## Lancer le site

Utilisez Node.js 22.23.4 ou ultérieur et la version de pnpm indiquée par `packageManager` dans `package.json`. Si pnpm n’est pas encore accessible et que Corepack est disponible, lancez `corepack enable`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Ouvrez `http://localhost:4321/les-recettes-de-Brigitte/`. Pour vérifier le site avant publication :

```sh
pnpm check
pnpm build
pnpm preview
```

## Ajouter ou modifier une recette

1. Lancez `pnpm nouvelle-recette mon-plat`. La commande copie `modeles/recette.md` dans `src/content/recettes/mon-plat/index.md`, en brouillon, sans écraser un dossier existant. Le nom du dossier détermine l’URL (`/recettes/mon-plat/`, sous le préfixe du site). Utilisez des minuscules non accentuées, des chiffres et des tirets. Renommer ce dossier change l’URL.
2. Modifiez le frontmatter (entre `---`) : `titre`, `description`, `categorie` (`entree`, `plat` ou `dessert`), `date` (`"AAAA-MM-JJ"`), `preparation` et `cuisson` (minutes entières, zéro accepté) et `portions` (entier positif). Ajoutez `valeursApproximatives: true` si ces trois valeurs sont approximatives. Renseignez `allergenes` avec une liste, ou `[]` si aucun allergène n’est déclaré ; omettez le champ si l’information n’est pas connue. `anecdote` est facultatif.
3. Rédigez les ingrédients et les étapes dans le Markdown, sous `## Ingrédients` et `## Étapes`.
4. Une fois la recette relue, remplacez `brouillon: true` par `brouillon: false`. Par défaut, une recette sans ce champ est publiée. Un brouillon n’apparaît pas sur le site, mais un fichier versionné reste visible aux personnes ayant accès au dépôt.

Pour une correction, ouvrez le `index.md` existant. Ne changez ni les quantités ni les allergènes sans demande.

### Ajouter des images et des vidéos

Placez les fichiers à côté de `index.md`, avec des noms simples (`photo.jpg`, `gestes.mp4`).

- **Couverture** : ajoutez `couverture: ./photo.jpg` et `couvertureAlt: "Description de la photo"` au frontmatter.
- **Image dans le texte** : utilisez `![Description utile de l’image](./photo.jpg)`. Astro optimise les images référencées ainsi et la couverture.
- **Vidéo locale** : ajoutez `video: ./gestes.mp4` au frontmatter. Si la vidéo transmet des informations utiles, fournissez aussi les étapes correspondantes dans le texte.
- **YouTube** : ajoutez `youtube: "IDENTIFIANT"` avec l’identifiant de 11 caractères (pas l’URL). Le lecteur externe ne se charge qu’après un clic ; aucun traceur ni cookie n’est ajouté par le site lui-même.

Une compilation échoue si un champ requis est absent ou invalide, ou si une image ou vidéo référencée est introuvable.

## Mettre à jour les ateliers

Ouvrez `src/data/ateliers.ts`. Ajoutez les dates confirmées à `datesAteliers` sous la forme `{ date: 'AAAA-MM-JJ' }`, en remplaçant le gabarit par la date réelle. `intitule` est facultatif. Seules les dates à venir (jour même inclus, heure de Paris) sont affichées ; la liste est recalculée lors de la compilation.

Pour ouvrir les inscriptions, renseignez `urlInscription` avec l’URL HTTPS publique d’un formulaire qui autorise l’intégration en iframe. Vérifiez le formulaire dans la page et via le lien direct. Le service externe gère les inscriptions ; ne versionnez ni les réponses ni d’autres données personnelles. Si l’URL est vide, la page affiche « Inscriptions bientôt ouvertes ».

## Publier sur GitHub Pages

1. Dans le dépôt GitHub, ouvrez **Settings → Pages**, puis choisissez **GitHub Actions** comme source.
2. Intégrez les changements à `main`. Le workflow GitHub Pages installe les dépendances avec pnpm, vérifie les types, compile `dist/` et le publie. Il peut aussi être lancé manuellement depuis **Actions** sur `main` et est planifié pour actualiser les prochaines dates.
3. Ouvrez <https://bastienmoulia.github.io/les-recettes-de-Brigitte/>. En cas de changement de dépôt ou de domaine, ajustez `site` et `base` dans `astro.config.ts`, puis testez les liens et médias avec `pnpm preview`.

Respectez les limites de **100 Mo par fichier** dans le dépôt et de **1 Go pour le site publié**. Compressez les médias, en particulier les MP4, et vérifiez la taille de `dist/` avant la publication.

Avant la mise en ligne, remplacez `[auteur]` dans `LICENSE` par le nom autorisé du titulaire des droits.