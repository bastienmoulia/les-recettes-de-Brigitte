import { readFile, rm } from 'node:fs/promises';
import type { AstroIntegration } from 'astro';
import { defineConfig } from 'astro/config';

function exclureMediasDesBrouillons(): AstroIntegration {
  const medias = new Set<string>();

  return {
    name: 'exclure-medias-des-brouillons',
    hooks: {
      'astro:config:setup': ({ updateConfig }) => {
        updateConfig({ vite: { plugins: [{
          name: 'origines-des-medias',
          apply: 'build',
          generateBundle(_options, bundle) {
            for (const asset of Object.values(bundle)) {
              if (asset.type !== 'asset') continue;
              const videoRecette = asset.originalFileNames.some((origine) =>
                /(?:^|\/)src\/content\/recettes\/[^/]+\/[^/]+\.mp4$/.test(origine));
              const imageAstro = !asset.originalFileNames.length &&
                /\.(?:avif|gif|jpe?g|png|svg|tiff?|webp|apng)$/i.test(asset.fileName);
              if (videoRecette || imageAstro) medias.add(asset.fileName);
            }
          },
        }] } });
      },
      'astro:build:done': async ({ pages, dir }) => {
        if (!medias.size) return;
        // Astro/Vite émettent aussi les originaux des médias qui n’apparaissent dans aucune page.
        const html = await Promise.all(pages.map(({ pathname }) =>
          readFile(new URL(`${pathname}index.html`, dir), 'utf8')));
        await Promise.all([...medias]
          .filter((fichier) => !html.some((page) => page.includes(`/${encodeURI(fichier)}`)))
          .map((fichier) => rm(new URL(encodeURI(fichier), dir), { force: true })));
      },
    },
  };
}

export default defineConfig({
  site: 'https://bastienmoulia.github.io',
  base: '/les-recettes-de-Brigitte',
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory' },
  integrations: [exclureMediasDesBrouillons()],
});
