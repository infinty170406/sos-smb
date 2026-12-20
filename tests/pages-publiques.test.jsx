import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { destinationLocale } from '../src/contenus/navigationLocale';
import { actualites, categories, filtrerPublications, ressources, tempsLecture } from '../src/contenus/pagesPubliques';
import { InterfacesPubliques } from '../src/pages/InterfacesPubliques';
import { pagesReference } from '../src/contenus/textesInterfaces';
import modeles from '../src/contenus/modelesReference.json';

function rendu(url) {
  return renderToStaticMarkup(<MemoryRouter initialEntries={[url]}><InterfacesPubliques /></MemoryRouter>);
}
function texte(html) {
  return html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ');
}

describe('navigation des interfaces SOS SMB', () => {
  it('redirige les chemins historiques vers les pages locales', () => {
    expect(destinationLocale('https://strongminds.org/about/')).toBe('/association');
    expect(destinationLocale('https://www.strongminds.org/donate/')).toBe('/don');
    expect(destinationLocale('https://strongminds.org/strongminds-faqs/')).toBe('/programmes#faq');
    expect(destinationLocale('https://strongminds.org/strongminds-privacy-policy/')).toBe('/confidentialite');
    expect(destinationLocale('https://strongminds.org/une-publication/')).toBe('/actualites');
    expect(destinationLocale('https://strongminds.org.example.org/about/')).toBeNull();
  });

  it('rend les pages avec les structures et interactions des références', () => {
    const avertissements = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const pages = [
        ['/association', 'Notre histoire', 'section-strongminds-single-column'],
        ['/programmes', 'Comment demander un soutien', 'section-strongminds-hero'],
        ['/actualites', 'Actualités', 'archive-all-posts'],
        ['/ressources', 'Bibliothèque de ressources', 'archive-all-posts'],
        ['/don', 'Mobile Money', 'section-strongminds-two-column'],
        ['/contact', 'Demande urgente', 'sos-formulaire'],
        ['/mentions-legales', 'Association éditrice', 'section-strongminds-single-column'],
        ['/confidentialite', 'Données de contact', 'section-strongminds-single-column'],
        ['/actualites/' + actualites[0].id, actualites[0].titre, 'section-strongminds-single-column'],
        ['/ressources/' + ressources[0].id, ressources[0].titre, 'section-strongminds-single-column'],
      ];
      for (const [url, libelle, structure] of pages) {
        const html = rendu(url);
        expect(texte(html), url).toContain(libelle);
        expect(html, url).toContain(structure);
        expect(html.match(/<main id="main"/g), url).toHaveLength(1);
        expect(html.match(/id="content-wrapper"/g), url).toHaveLength(1);
        expect(html, url).not.toMatch(/(?:src|href)="https?:\/\/(?:www\.)?strongminds\.org/);
      }
      const erreurs = avertissements.mock.calls.filter(([message]) => !String(message).includes('useLayoutEffect'));
      expect(erreurs.map(args => args.map(String).join(' | '))).toEqual([]);
    } finally { avertissements.mockRestore(); }
  });

  it('référence uniquement des modèles existants', () => {
    for (const sections of Object.values(pagesReference)) {
      for (const section of sections) expect(modeles[section.modele]).toBeDefined();
    }
  });
});

describe('bibliothèque SOS SMB', () => {
  it('couvre les catégories et recherche sans tenir compte des accents', () => {
    for (const categorie of categories) expect(ressources.some(r => r.categorie === categorie)).toBe(true);
    expect(filtrerPublications(ressources, 'sante mentale', 'Comprendre')).toHaveLength(1);
    expect(filtrerPublications(ressources, 'aucun résultat')).toHaveLength(0);
    expect(tempsLecture(ressources[0])).toBeGreaterThanOrEqual(1);
  });
});
