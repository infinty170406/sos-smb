import { it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { existsSync } from 'node:fs';
import { Accueil } from '../src/pages/accueil/Accueil';
import { articlesAccueil } from '../src/contenus/articlesAccueil';
it('préserve le bandeau, le lecteur local et la navigation de la page d’accueil', () => {
  const html = renderToStaticMarkup(
    <MemoryRouter>
      <Accueil />
    </MemoryRouter>,
  );
  expect(html.match(/<h1[ >]/g)).toHaveLength(1);
  expect(html.match(/id="banniere-accueil"/g)).toHaveLength(1);
  expect(html).toContain('href="/programmes#partenariats"');
  expect(html).toContain('preload="none"');
  expect(html).toContain('presentation-sos-smb.mp4');
  expect(html).not.toContain('single-slide');
});
it('conserve des titres uniques et des photos locales pour le carrousel', () => {
  expect(new Set(articlesAccueil.map((a) => a.titre)).size).toBe(articlesAccueil.length);
  for (const { image } of articlesAccueil)
    if (image) expect(existsSync('public' + image), image).toBe(true);
});
