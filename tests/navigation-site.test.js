import { afterEach, describe, expect, it, vi } from 'vitest';
import { appliquerMarqueSite, navigationSite } from '../src/contenus/navigationSite';
import { destinationLocale } from '../src/contenus/navigationLocale';
import { pagesReference } from '../src/contenus/textesInterfaces';
import { appliquerLogo } from '../src/contenus/appliquerLogo';

afterEach(() => vi.unstubAllGlobals());

describe('navigation publique SOS SMB', () => {
  it('limite les menus aux rubriques retenues et à des destinations locales existantes', () => {
    expect(navigationSite.map(e => e.libelle)).toEqual([
      'Accueil', 'Qui sommes-nous', 'Programmes', 'Actualités', 'S’informer', 'Contact', 'Faire un don',
    ]);
    const routes = new Set(['/', '/association', '/programmes', '/actualites', '/ressources', '/contact', '/don']);
    for (const entree of navigationSite) {
      for (const lien of [entree, ...(entree.enfants || [])]) {
        const [chemin, ancre] = lien.vers.split('#');
        expect(routes.has(chemin)).toBe(true);
        if (ancre) {
          expect(chemin === '/actualites' ? ancre === 'galerie' : pagesReference[chemin]?.some(s => s.ancre === ancre)).toBe(true);
        }
      }
    }
  });

  it('redirige aussi les anciennes adresses sans protocole vers le site local', () => {
    expect(destinationLocale('//strongminds.org/about/')).toBe('/association');
    expect(destinationLocale('https://www.strongminds.org/donate/')).toBe('/don');
    expect(destinationLocale('https://strongminds.org.example.org/about/')).toBeNull();
  });

  it('remplace les mentions visibles et accessibles de la marque source', () => {
    vi.stubGlobal('NodeFilter', { SHOW_TEXT: 4 });
    const texte = { data: 'Bienvenue chez StrongMinds', parentElement: { closest: () => null } };
    const attributs = { alt: 'StrongMinds logo' };
    const image = {
      getAttribute: key => attributs[key],
      setAttribute: (key, valeur) => { attributs[key] = valeur; },
    };
    let lu = false;
    appliquerMarqueSite({
      body: { querySelectorAll: key => key === '[alt]' ? [image] : [] },
      createTreeWalker: () => ({ nextNode: () => { if (lu) return null; lu = true; return texte; } }),
    });
    expect(texte.data).toBe('Bienvenue chez SOS SMB');
    expect(attributs.alt).toBe('SOS SMB logo');
  });

  it('relie les logos à l’accueil', () => {
    const attributsLien = { href: '#haut-de-page', target: '_blank' };
    const lien = {
      setAttribute: (cle, valeur) => { attributsLien[cle] = valeur; },
      removeAttribute: cle => { delete attributsLien[cle]; },
    };
    const image = { setAttribute: vi.fn(), removeAttribute: vi.fn(), classList: { add: vi.fn() }, closest: () => lien };
    appliquerLogo({ querySelectorAll: selecteur => selecteur.startsWith('header.site-header img') ? [image] : [] });
    expect(attributsLien.href).toBe('/');
    expect(attributsLien['aria-label']).toContain('Accueil');
    expect(attributsLien.target).toBeUndefined();
  });
});
