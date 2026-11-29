import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { parseFrontmatter } from '@astrojs/markdown-remark';

test('une recette générée reste compatible avec Pages CMS', (t) => {
  const racine = mkdtempSync(join(tmpdir(), 'recettes-test-'));
  t.after(() => rmSync(racine, { recursive: true, force: true }));
  for (const dossier of ['scripts', 'modeles', 'src/content/recettes']) {
    mkdirSync(join(racine, dossier), { recursive: true });
  }
  copyFileSync(new URL('./nouvelle-recette.mjs', import.meta.url), join(racine, 'scripts/nouvelle-recette.mjs'));
  copyFileSync(new URL('../modeles/recette.md', import.meta.url), join(racine, 'modeles/recette.md'));

  const slug = 'creme-brulee';
  execFileSync(process.execPath, [join(racine, 'scripts/nouvelle-recette.mjs'), slug]);
  const recette = parseFrontmatter(readFileSync(join(racine, `src/content/recettes/${slug}/index.md`), 'utf8')).frontmatter;
  const yaml = readFileSync(new URL('../.pages.yml', import.meta.url), 'utf8');
  const configuration = parseFrontmatter(`---\n${yaml}\n---\n`).frontmatter;
  const collection = configuration.content.find(({ name }) => name === 'recettes');
  const identifiant = collection.fields.find(({ name }) => name === 'identifiant');
  const brouillon = collection.fields.find(({ name }) => name === 'brouillon');

  assert.equal(recette.identifiant, slug);
  assert.match(recette.identifiant, new RegExp(identifiant.pattern.regex));
  assert.equal(collection.filename.replace('{fields.identifiant}', recette.identifiant), `/${slug}/index.md`);
  assert.equal(recette.brouillon, true);
  assert.equal(brouillon.default, true);
  assert.match(recette.date, /^\d{4}-\d{2}-\d{2}$/);
});
