import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { EnteteSite } from '../src/site/EnteteSite';
import { PiedSite } from '../src/site/PiedSite';

describe('navigation SOS SMB', () => {
  it('relie les logos à l’accueil et propose les pages locales', () => {
    const entete = renderToStaticMarkup(
      <EnteteSite ouvert={false} basculer={() => {}} sousMenu={null} definirSousMenu={() => {}} />,
    );
    expect(entete).toContain('href="/"');
    expect(entete).toContain('src="/images/logo.jpeg"');
    for (const chemin of [
      '/association',
      '/programmes',
      '/actualites',
      '/ressources',
      '/contact',
      '/don',
    ]) {
      expect(entete).toContain('href="' + chemin);
    }
    expect(entete).not.toMatch(/href="https?:\/\//);
  });

  it('indique l’état du menu mobile et des sous-menus', () => {
    const entete = renderToStaticMarkup(
      <EnteteSite
        ouvert
        basculer={() => {}}
        sousMenu="sos-menu-mobile-programmes"
        definirSousMenu={() => {}}
      />,
    );
    expect(entete).toContain('id="slideout-menu" aria-hidden="false"');
    expect(entete).toContain('aria-controls="sos-menu-mobile-programmes" aria-expanded="true"');
    expect(renderToStaticMarkup(<PiedSite />)).toContain('SOS SMB');
  });
});
