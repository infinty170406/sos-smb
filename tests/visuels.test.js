import { describe, expect, it } from 'vitest';
import { choisirVisuel } from '../src/contenus/appliquerImages';

describe('choix des illustrations SOS SMB', () => {
  it('associe les thèmes aux visuels correspondants', () => {
    expect(['jeunesse', 'formation']).toContain(choisirVisuel('Santé mentale des jeunes'));
    expect(['travail', 'formation']).toContain(choisirVisuel('Santé mentale au travail'));
    expect(['famille', 'ecoute']).toContain(choisirVisuel('Soutien aux familles'));
    expect(['emotions', 'ecoute', 'bien-etre']).toContain(choisirVisuel('Stress et gestion du stress'));
  });

  it('reste stable pour un même titre', () => {
    expect(choisirVisuel('Gestion des émotions')).toBe(choisirVisuel('Gestion des émotions'));
  });
});
