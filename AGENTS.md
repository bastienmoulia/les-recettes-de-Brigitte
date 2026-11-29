# Guide des agents

- **Objectif** : maintenir un carnet familial et une page d’ateliers en français, statiques et accessibles. Astro et TypeScript strict ; pas de serveur, de framework UI ni de suivi d’audience.
- **Structure** : pages dans `src/pages/`, validation dans `src/content.config.ts`, ateliers Markdown dans `src/content/ateliers/`, filtrage des dates dans `src/data/ateliers.ts`, formulaires Pages CMS dans `.pages.yml`, déploiement dans `.github/workflows/pages.yml`.
- **Commandes** : pnpm uniquement ; `pnpm install --frozen-lockfile`, `pnpm dev`, `pnpm nouvelle-recette <slug>`, `pnpm check`, `pnpm build`, `pnpm preview`. Ne versionner que `pnpm-lock.yaml` comme fichier de verrouillage.
- **Recettes** : `src/content/recettes/<slug>/index.md`. Suivre `modeles/recette.md` pour le frontmatter et les sections « Ingrédients » et « Étapes ». Mettre les médias à côté du Markdown, utiliser des chemins relatifs et fournir des textes alternatifs. Garder `brouillon: true` jusqu’à validation éditoriale.
- **Conventions** : ne jamais inventer ni modifier des quantités ou allergènes sans demande. Ne pas inventer de nom, d’adresse, de prix ou de témoignage. Ne versionner aucune donnée personnelle.
- **Avant de terminer** : lancer `pnpm check` et `pnpm build`. En prévisualisation, vérifier les liens et médias sous le `base` GitHub Pages, l’absence des brouillons et, selon le changement, les filtres, l’impression ou les inscriptions.
