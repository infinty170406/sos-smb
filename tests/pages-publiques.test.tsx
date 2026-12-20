import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import {
  actualites,
  categories,
  filtrerPublications,
  ressources,
  tempsLecture,
} from '../src/contenus/pagesPubliques';
import { InterfacesPubliques } from '../src/pages/InterfacesPubliques';
import { pages } from '../src/contenus/metadonnees';

function rendu(url: string) {
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[url]}>
      <InterfacesPubliques />
    </MemoryRouter>,
  );
}
function texte(html: string) {
  return html
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ');
}

describe('navigation des interfaces SOS SMB', () => {
  it('rend les pages avec les structures et interactions des références', () => {
    const avertissements = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const pages = [
        ['/association', 'Notre histoire', 'section-sos-single-column'],
        ['/programmes', 'Comment demander un soutien', 'section-sos-hero'],
        ['/actualites', 'Actualités', 'archive-all-posts'],
        ['/ressources', 'Bibliothèque de ressources', 'archive-all-posts'],
        ['/don', 'Mobile Money', 'section-sos-two-column'],
        ['/contact', 'Demande urgente', 'sos-formulaire'],
        ['/mentions-legales', 'Association éditrice', 'section-sos-single-column'],
        ['/confidentialite', 'Données de contact', 'section-sos-single-column'],
        ['/actualites/' + actualites[0].id, actualites[0].titre, 'section-sos-single-column'],
        ['/ressources/' + ressources[0].id, ressources[0].titre, 'section-sos-single-column'],
      ];
      for (const [url, libelle, structure] of pages) {
        const html = rendu(url);
        expect(texte(html), url).toContain(libelle);
        expect(html, url).toContain(structure);
        expect(html.match(/<main id="main"/g), url).toHaveLength(1);
        expect(html.match(/id="content-wrapper"/g), url).toHaveLength(1);
        expect(html.match(/<h1[ >]/g), url).toHaveLength(1);
      }
      const erreurs = avertissements.mock.calls.filter(
        ([message]) => !String(message).includes('useLayoutEffect'),
      );
      expect(erreurs.map((args) => args.map(String).join(' | '))).toEqual([]);
    } finally {
      avertissements.mockRestore();
    }
  });

  it('rend chaque section déclarée sur sa page', () => {
    for (const chemin of Object.keys(pages).filter((p) => p !== '/')) {
      expect(() => rendu(chemin)).not.toThrow();
    }
  });
});

describe('bibliothèque SOS SMB', () => {
  it('couvre les catégories et recherche sans tenir compte des accents', () => {
    for (const categorie of categories)
      expect(ressources.some((r) => r.categorie === categorie)).toBe(true);
    expect(filtrerPublications(ressources, 'sante mentale', 'Comprendre')).toHaveLength(1);
    expect(filtrerPublications(ressources, 'aucun résultat')).toHaveLength(0);
    expect(tempsLecture(ressources[0])).toBeGreaterThanOrEqual(1);
  });
});
