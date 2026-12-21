import { describe, expect, it } from 'vitest';
import { choisirPhotographie } from '../src/contenus/photographies';

describe('choix des photographies SOS SMB', () => {
  it('associe les thèmes aux visuels correspondants', () => {
    expect(choisirPhotographie('Santé mentale des jeunes', new Map())).toContain('/formation-');
    expect(choisirPhotographie('Santé mentale au travail', new Map())).toMatch(
      /\/(travail|ecoute)-/,
    );
    expect(choisirPhotographie('Soutien aux familles', new Map())).toMatch(/\/(famille|ecoute)-/);
  });
  it('reste stable pour un même titre et une même position', () => {
    expect(choisirPhotographie('Gestion des émotions', new Map(), 3)).toBe(
      choisirPhotographie('Gestion des émotions', new Map(), 3),
    );
  });
});
