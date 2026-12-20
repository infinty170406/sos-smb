import { it, expect } from 'vitest';
import { exemples } from '../src/contenus/exemples';
import { filtrer, tempsLecture } from '../src/publications/recherche';
const { ressources } = exemples((fr) => fr);
it('combine les filtres et ignore la casse, les accents et les espaces', () => {
  expect(filtrer(ressources, ' ECHANGE ', 'Soutien').map((a) => a.id)).toEqual(['premier-contact']);
  expect(filtrer(ressources, 'conversations inexistantes', '')).toHaveLength(0);
  expect(filtrer(ressources, '', '')).toEqual(ressources);
});
it('arrondit le temps de lecture à la minute supérieure', () => {
  expect(tempsLecture(ressources[0])).toBe(1);
  expect(tempsLecture({ ...ressources[0], paragraphes: ['mot '.repeat(201)] })).toBe(2);
});
