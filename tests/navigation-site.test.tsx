import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { EnteteSite } from '../src/site/EnteteSite';
import { PiedSite } from '../src/site/PiedSite';

describe('navigation SOS SMB', () => {
  it('relie les logos et les menus aux rubriques', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <EnteteSite />
        <PiedSite />
      </MemoryRouter>,
    );
    expect(html.match(/href="\/"[^>]*><img/g)).toHaveLength(3);
    for (const url of [
      'association',
      'programmes',
      'actualites',
      'ressources',
      'contact',
      'don',
      'confidentialite',
      'mentions-legales',
    ])
      expect(html).toContain('href="/' + url);
    expect(html).toContain('SOS SANTÉ MENTALE ET BIEN-ÊTRE POUR TOUS');
    expect(html).toContain('href="tel:+237670069084"');
    expect(html).toContain('href="tel:+237691301464"');
    expect(html).toContain('https://wa.me/237670069084');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-controls="slideout-menu"');
  });
});
