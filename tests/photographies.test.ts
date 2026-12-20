import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import photos from '../src/contenus/photographiesPexels.json';
import { choisirPhotographie, illustrationPublication } from '../src/contenus/photographies';

describe('photographies contextuelles', () => {
  it('dispose de fichiers locaux uniques et de leurs sources', () => {
    expect(new Set(photos.map((p) => p.fichier)).size).toBe(photos.length);
    for (const photo of photos) {
      expect(existsSync('public' + photo.fichier)).toBe(true);
      expect(photo.source).toBe('https://www.pexels.com/photo/' + photo.id + '/');
      expect(photo.largeur).toBeGreaterThan(0);
      expect(photo.hauteur).toBeGreaterThan(0);
    }
  });

  it('répartit les photos entre les cartes d’un thème', () => {
    const usages = new Map();
    const choix = Array.from({ length: 6 }, (_, i) =>
      choisirPhotographie('Écoute psychologique', usages, i),
    );
    expect(new Set(choix).size).toBe(6);
    expect(choix.every((f) => /\/(ecoute|bien-etre)-/.test(f))).toBe(true);
  });

  it('sélectionne une image paysage pour les bannières', () => {
    const fichier = choisirPhotographie('Formation des jeunes', new Map(), 0, true);
    const photo = photos.find((p) => p.fichier === fichier);
    expect(photo).toBeDefined();
    expect(photo!.largeur).toBeGreaterThanOrEqual(photo!.hauteur);
  });

  it('préserve les médias fournis par l’administration', () => {
    expect(illustrationPublication('https://example.org/photo.webp', 'Écoute')).toBe(
      'https://example.org/photo.webp',
    );
    expect(illustrationPublication('/uploads/atelier.webp', 'Atelier')).toBe(
      '/uploads/atelier.webp',
    );
    expect(illustrationPublication('/images/groupe.webp', 'Atelier')).toMatch(
      /^\/images\/pexels\//,
    );
  });
});
