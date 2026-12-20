import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { destinationLocale } from '../src/contenus/navigationLocale';
import { actualites, categories, filtrerPublications, ressources, tempsLecture } from '../src/contenus/pagesPubliques';
import { InterfacesPubliques } from '../src/pages/InterfacesPubliques';

describe('navigation des pages SOS SMB', () => {
  it('redirige les chemins historiques vers les interfaces locales', () => {
    expect(destinationLocale('https://strongminds.org/about/')).toBe('/association');
    expect(destinationLocale('https://www.strongminds.org/donate/')).toBe('/don');
    expect(destinationLocale('https://strongminds.org/strongminds-faqs/')).toBe('/programmes#faq');
    expect(destinationLocale('https://strongminds.org/strongminds-privacy-policy/')).toBe('/confidentialite');
    expect(destinationLocale('https://strongminds.org/une-publication/')).toBe('/actualites');
    expect(destinationLocale('https://strongminds.org.example.org/about/')).toBeNull();
    expect(destinationLocale('mailto:contact@example.org')).toBeNull();
  });

  it('rend les interfaces et les articles à leur adresse directe', () => {
    const avertissements = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const pages = [
        ['/association', 'Notre histoire'], ['/programmes', 'Questions fréquentes'],
        ['/actualites', 'Articles et événements'], ['/ressources', 'Bibliothèque de ressources'],
        ['/don', 'Mobile Money'], ['/contact', 'Écrire à l’association'],
        ['/mentions-legales', 'Association éditrice'], ['/confidentialite', 'Données de contact'],
        ['/actualites/' + actualites[0].id, actualites[0].titre],
        ['/ressources/' + ressources[0].id, ressources[0].titre],
        ['/inconnue', 'Page introuvable'],
      ];
      for (const [url, texte] of pages) {
        const html = renderToStaticMarkup(<MemoryRouter initialEntries={[url]}><InterfacesPubliques /></MemoryRouter>);
        expect(html, url).toContain(texte);
      }
    } finally { avertissements.mockRestore(); }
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
