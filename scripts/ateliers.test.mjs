import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ateliersAVenir, jourParis } from '../src/data/ateliers.ts';
import { dateHeureLongue } from '../src/lib/dates.ts';

test('les ateliers publiés sont triés du plus récent au plus ancien, jour même inclus', () => {
  const atelier = (id, date, brouillon = false) => ({ id, data: { date, brouillon } });
  const ateliers = [
    atelier('matin', '2026-11-29T09:00'),
    atelier('passe', '2026-11-28T23:59'),
    atelier('brouillon', '2026-12-03T14:00', true),
    atelier('soir', '2026-11-29T20:00'),
    atelier('futur', '2026-12-01T14:00'),
  ];
  const resultat = ateliersAVenir(ateliers, new Date('2026-11-29T22:30:00Z'));
  assert.deepEqual(resultat.map(({ id }) => id), ['futur', 'soir', 'matin']);
  assert.equal(ateliers[0].id, 'matin');
  assert.deepEqual(ateliersAVenir(ateliers, new Date('2026-12-04T00:00:00Z')), []);
});

test('les ateliers expirent à minuit à Paris, été comme hiver', () => {
  for (const [avant, minuit, date] of [
    ['2026-11-29T22:59:59Z', '2026-11-29T23:00:00Z', '2026-11-29T14:00'],
    ['2026-07-01T21:59:59Z', '2026-07-01T22:00:00Z', '2026-07-01T14:00'],
  ]) {
    const ateliers = [{ data: { date, brouillon: false } }];
    assert.equal(jourParis(new Date(avant)), date.slice(0, 10));
    assert.equal(ateliersAVenir(ateliers, new Date(avant)).length, 1);
    assert.equal(ateliersAVenir(ateliers, new Date(minuit)).length, 0);
  }
});

test('la date et l’heure saisies à Paris restent inchangées à l’affichage', () => {
  assert.equal(dateHeureLongue('2026-07-01T14:30'), '1 juillet 2026 à 14:30');
  assert.equal(dateHeureLongue('2026-11-29T09:00'), '29 novembre 2026 à 09:00');
});
