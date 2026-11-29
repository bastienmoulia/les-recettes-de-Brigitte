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

## Modifier les recettes sans Git : POC Pages CMS

Pages CMS fournit un formulaire pour les recettes et enregistre chaque modification dans le dépôt. Le site reste statique et aucun compte Pages CMS n’est nécessaire pour le consulter.

### Activer le POC

1. Rendez la configuration `.pages.yml` disponible sur la branche GitHub à tester. Connectez-vous à [Pages CMS](https://app.pagescms.org/) avec un compte GitHub ayant accès en écriture au dépôt, installez l’application GitHub Pages CMS sur ce dépôt, puis ouvrez le projet et choisissez cette branche. La configuration de chaque branche est indépendante.
2. Dans **Collaborators**, invitez les personnes de confiance par leur adresse e-mail. Elles se connectent avec l’adresse invitée, sans nécessairement avoir de compte GitHub. Par défaut, elles peuvent modifier le contenu et les médias exposés sur toutes les branches, y compris `main` ; les restrictions fines par rôle nécessitent Pages CMS Pro. Retirez leur accès dans le même écran si nécessaire. Voir le [guide des invitations](https://pagescms.org/docs/guides/collaborators/).
3. Testez d’abord sur une branche autre que `main`. Aucun aperçu automatique de cette branche n’est configuré : demandez à une personne responsable de vérifier les changements avant leur intégration. Pour utiliser le formulaire sur `main`, la configuration doit d’abord y être intégrée.

### Créer, modifier et publier

1. Dans **Recettes**, choisissez **Nouvelle recette** ou ouvrez une recette existante. Pour une nouvelle recette, renseignez notamment son titre, sa description, sa catégorie, sa date, les temps et le nombre de portions.
2. Choisissez une **adresse de recette** unique, par exemple `tarte-aux-pommes` : uniquement des minuscules sans accents, des chiffres et des tirets simples. Elle crée le dossier et l’URL. Pour une ancienne recette dont ce champ est vide, reprenez le nom de son dossier actuel, visible dans la médiathèque ou à la fin de son URL ; ensuite, ne le modifiez plus. Changer ce champ ou le titre ne renomme pas le dossier existant.
3. Rédigez les ingrédients et les étapes dans les sections prévues, sans inventer ni modifier les quantités. Les temps sont des minutes entières, les portions un nombre entier positif ; cochez la case si ces valeurs sont approximatives.
4. Pour une nouvelle recette créée avec **Nouvelle recette**, laissez **Brouillon** activé et enregistrez. Après relecture, désactivez-le et enregistrez pour rendre la recette publiable. N’utilisez pas **Duplicate** pour créer une recette : cette fonction reprend notamment l’état publié de l’original et ne conserve pas forcément ses champs non exposés.

**Attention :** chaque enregistrement sur `main` déclenche le déploiement, et les corrections d’une recette déjà publiée deviennent donc publiques sans validation supplémentaire. Les brouillons ne figurent pas sur le site, mais restent lisibles dans le dépôt public. Pour une ancienne recette sans champ `brouillon`, vérifiez son état : Pages CMS peut cocher **Brouillon** par défaut alors que le site la considère publiée.

Les allergènes ne sont pas modifiables dans ce POC : leur absence signifie « non renseignés », ce qui est différent d’une liste vide. Le mode fusion conserve leur valeur et les autres champs non exposés lors de la modification d’une recette existante ; pour les renseigner ou les corriger, demandez à une personne responsable de modifier le fichier. Ne déduisez pas les allergènes.

### Ajouter une image ou une vidéo avec Pages CMS

1. Pour une nouvelle recette, enregistrez-la d’abord en brouillon. Dans **Médias des recettes**, ouvrez le dossier correspondant à son adresse, puis téléversez l’image ou la vidéo MP4. Relevez le nom effectivement affiché : Pages CMS peut simplifier le nom du fichier.
2. Rouvrez la recette et indiquez par exemple `./photo.jpg` dans **Fichier de couverture**, avec une description dans **Description de l’image de couverture**. Pour une vidéo, indiquez par exemple `./gestes.mp4` dans **Fichier vidéo MP4**. Enregistrez les deux champs de couverture ensemble.

La sélection automatique d’une couverture et l’insertion visuelle d’images dans le texte ne sont pas disponibles dans ce POC : la médiathèque ne choisit pas automatiquement le dossier de la recette. Pour une image dans le texte, utilisez le mode **Source** et la syntaxe `![Description utile](./photo.jpg)`. Ne déplacez, ne renommez et ne supprimez pas les dossiers ou médias existants depuis la médiathèque : cela peut casser des recettes.

Pages CMS ne vérifie pas toutes les règles du site : notamment les nombres entiers, la présence du texte alternatif et l’existence des fichiers. Si la compilation échoue, la nouvelle version n’est pas publiée ; corrigez les champs ou les fichiers puis enregistrez à nouveau.

## Ajouter ou modifier une recette avec les fichiers

1. Lancez `pnpm nouvelle-recette mon-plat`. La commande copie `modeles/recette.md` dans `src/content/recettes/mon-plat/index.md`, en brouillon, sans écraser un dossier existant, et renseigne `identifiant` pour Pages CMS. Le nom du dossier détermine l’URL (`/recettes/mon-plat/`, sous le préfixe du site). Utilisez des minuscules non accentuées, des chiffres et des tirets. Renommer ce dossier change l’URL ; gardez alors `identifiant` identique au nom du dossier.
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