import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { correspondAuxFiltres } from '../src/lib/filtrer-recettes.mjs';

test('la recherche ignore la casse, les accents et les espaces autour', () => {
  assert.equal(correspondAuxFiltres('Crème au citron', 'dessert', ' CREME ', ''), true);
  assert.equal(correspondAuxFiltres('Crème au citron', 'dessert', 'chocolat', ''), false);
});

test('la catégorie et le texte se combinent', () => {
  assert.equal(correspondAuxFiltres('Tarte aux pommes', 'dessert', 'pommes', 'dessert'), true);
  assert.equal(correspondAuxFiltres('Tarte aux pommes', 'dessert', 'pommes', 'plat'), false);
  assert.equal(correspondAuxFiltres('Tarte aux pommes', 'dessert', '', ''), true);
});
