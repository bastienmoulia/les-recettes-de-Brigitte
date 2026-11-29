# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

La famille et les proches (famille et amis) qui consultent et se transmettent des recettes familiales. Ils peuvent aussi être invités à des ateliers de cuisine occasionnels.

## Product Purpose

Conserver et transmettre les recettes familiales, puis proposer de temps en temps des ateliers de cuisine à la famille et aux amis.

## Positioning

À préciser : le mécanisme ou le positionnement distinctif au-delà du carnet de recettes familial n’a pas été confirmé.

## Operating Context

Le site est en français et se consulte comme un carnet familial partagé. Les visiteurs peuvent parcourir les recettes et, lorsque des dates sont confirmées, découvrir les ateliers et accéder à leur formulaire d’inscription.

## Capabilities and Constraints

- Site statique construit avec Astro et TypeScript strict ; pas de serveur ni de framework UI.
- Le thème clair ou sombre suit les préférences de l’appareil ; l’impression des recettes reste en clair.
- Les recettes sont classées par catégorie et présentent les ingrédients, les étapes, les temps de préparation et de cuisson, les portions et l’état des informations sur les allergènes. Les temps et portions peuvent être indiqués comme approximatifs. Des médias et anecdotes peuvent être associés.
- Les ateliers affichent les dates confirmées et peuvent intégrer un formulaire externe d’inscription.
- Aucun suivi d’audience. Ne pas versionner de données personnelles.
- Ne pas inventer ni modifier des quantités ou des allergènes sans demande.
- Les informations approximatives ou à confirmer et les allergènes non renseignés sont signalés ; seules des dates d’ateliers confirmées sont annoncées.

## Brand Commitments

Le nom public du site est « Les recettes de Brigitte ». Le contenu est en français.

## Evidence on Hand

Une recette de baba au rhum est présente dans `src/content/recettes/baba-au-rhum/index.md` ; ses temps et portions sont approximatifs et ses allergènes ne sont pas renseignés. Aucun témoignage ni contenu réel d’atelier n’est documenté dans le dépôt.

## Product Principles

- Préserver les recettes familiales pour pouvoir les consulter et les transmettre.
- Présenter les recettes avec des informations pratiques et fidèles, sans en altérer les ingrédients ou les quantités.
- Annoncer les ateliers seulement lorsque leurs informations sont confirmées.
- Respecter la vie privée des personnes liées au cercle familial.

## Accessibility & Inclusion

L’accessibilité est un objectif du site. Aucune norme de conformité particulière n’a été précisée.
