import { test, expect } from '@playwright/test';
import { pages } from '../src/contenus/metadonnees';
import { actualites, ressources } from '../src/contenus/pagesPubliques';
import type Axe from 'axe-core';
declare global {
  interface Window {
    axe: typeof Axe;
  }
}
import { resolve } from 'node:path';

const routes = [
  ...Object.keys(pages),
  '/actualites/' + actualites[0].id,
  '/ressources/' + ressources[0].id,
];
for (const width of [390, 820, 1440]) {
  test('Navigation, médias et accessibilité à ' + width + ' px', async ({ page, baseURL }) => {
    test.setTimeout(90000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 900 });
    const erreurs: string[] = [];
    page.on('pageerror', (e) => erreurs.push(e.message));
    page.on('response', (r) => {
      if (r.status() >= 400) erreurs.push(r.url());
    });
    page.on('console', (m) => {
      if (m.type() === 'error') erreurs.push(m.text().slice(0, 180));
    });
    await page.route('**/*', (route) => {
      const url = new URL(route.request().url());
      if (url.origin === baseURL) return route.continue();
      erreurs.push(url.hostname);
      return route.abort();
    });
    await page.addInitScript({ path: resolve('node_modules/axe-core/axe.min.js') });
    const titres = new Set<string>();
    const descriptions = new Set<string>();
    const ids = new Map<string, string[]>();
    const liens = new Set<string>();
    for (const route of routes) {
      const reponse = await page.goto(route);
      expect(reponse?.headers()['x-content-type-options']).toBe('nosniff');
      expect(reponse?.headers()['content-security-policy']).toContain("frame-ancestors 'none'");
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page.locator('main a img')).toHaveCount(0);
      await page.evaluate(() => document.fonts.ready);
      const infos = await page.evaluate(() => ({
        largeur: document.documentElement.scrollWidth,
        ids: Array.from(document.querySelectorAll('[id]'), (e) => e.id),
        liens: Array.from(document.links)
          .filter((a) => a.origin === location.origin && a.hash)
          .map((a) => a.pathname + a.hash),
        description:
          document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content || '',
        images: Array.from(document.images)
          .filter((i) => i.complete && !i.naturalWidth)
          .map((i) => i.src),
      }));
      expect(infos.largeur, route).toBeLessThanOrEqual(width);
      expect(infos.images, route).toEqual([]);
      expect(new Set(infos.ids).size, route).toBe(infos.ids.length);
      ids.set(route, infos.ids);
      infos.liens.forEach((lien) => liens.add(lien));
      titres.add(await page.title());
      descriptions.add(infos.description);
      const violations = await page.evaluate(async () => {
        const axe = window.axe;
        const audit = await axe.run(document, {
          runOnly: {
            type: 'tag',
            values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
          },
          resultTypes: ['violations'],
        });
        return audit.violations.map((v) => [v.id, v.nodes[0].target]);
      });
      expect.soft(violations, route).toEqual([]);
    }
    for (const lien of liens) {
      const [url, id] = lien.split('#');
      expect(ids.get(url), lien).toContain(id);
    }
    expect(titres.size).toBe(routes.length);
    expect(descriptions.size).toBe(routes.length);
    expect(erreurs).toEqual([]);
  });
}

test('La première visite de la FAQ depuis le menu mobile atteint son ancre', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.locator('#slideout-trigger');
  await menu.click();
  await expect(page.locator('#nav-close')).toBeFocused();
  await expect(page.locator('#slideout-nav a[href="/don"]')).toBeVisible();
  await page.locator('#nav-close').click();
  await expect(menu).toBeFocused();
  await menu.click();
  const programmes = page.locator('#slideout-nav').getByRole('button', { name: 'Programmes' });
  await programmes.click();
  await page.locator('#slideout-nav').getByText('Questions fréquentes').click();
  await expect(page.locator('#faq')).toBeInViewport();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await page.locator('#faq summary').first().click();
  await expect(page.locator('#faq details[open]')).toHaveCount(1);
  await menu.click();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await page.locator('#header-wrapper a img').click();
  await expect(page).toHaveURL('/');
});

test('Le menu mobile glisse en plein écran et respecte les mouvements réduits', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const bouton = page.locator('#slideout-trigger');
  const panneau = page.locator('#slideout-menu');
  await expect(panneau).toHaveAttribute('aria-hidden', 'true');
  expect(await panneau.evaluate((el) => (el as HTMLElement).inert)).toBe(true);
  await expect(panneau).toHaveCSS('transition-duration', '0.35s, 0s');
  await bouton.click();
  await expect(page.locator('#nav-close')).toBeFocused();
  await expect(panneau).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
  const dimensions = await panneau.boundingBox();
  expect(dimensions?.width).toBe(390);
  expect(dimensions?.height).toBe(844);
  await page.keyboard.press('Escape');
  await expect(bouton).toBeFocused();
  await expect(panneau).toHaveAttribute('aria-hidden', 'true');
  await expect(panneau).toBeHidden();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(panneau).toHaveCSS('transition-duration', '0s');
  await bouton.click();
  await expect(panneau).toBeVisible();
  await page.locator('#nav-close').click();
  await expect(panneau).toBeHidden();
});

test('Menu utilisable au clavier et carrousel progressif', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const bouton = page.locator('#menu').getByRole('button', { name: 'Programmes' });
  await bouton.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.locator('#menu a[href$="#soutien"]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(bouton).toBeFocused();
  await expect(page.locator('.sos-piste')).toHaveCount(0);
  await page.locator('#decouvrir').scrollIntoViewIfNeeded();
  const piste = page.locator('.sos-piste');
  await expect(piste.locator('.single-slide')).toHaveCount(6);
  await page.getByRole('button', { name: 'Suivant' }).click();
  await expect.poll(() => piste.evaluate((e) => e.scrollLeft)).toBeGreaterThan(30);
  await piste.evaluate((e) => e.scrollTo({ left: e.scrollWidth, behavior: 'instant' }));
  await expect.poll(() => piste.locator('.single-slide').count()).toBeGreaterThan(6);
});

test('Recherche, lecture et retour à l’accueil', async ({ page }) => {
  await page.goto('/ressources');
  await page.getByRole('searchbox').fill('isolement');
  await expect(page.locator('.post')).toHaveCount(1);
  await page.locator('.read-more-button').click();
  await expect(page).toHaveURL(/ressources\/prevenir-isolement/);
  await expect(page).toHaveTitle(/isolement/i);
  await page.getByText('Retour à la liste').click();
  await expect(page.locator('.post')).toHaveCount(ressources.length);
  await page.goto('/inconnue');
  await expect(page.locator('main h1')).toHaveText('Page introuvable');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});
test('Le bandeau et la palette restent adaptés aux trois formats', async ({ page }) => {
  const bandeau = page.locator('#banniere-accueil');
  for (const width of [390, 820, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await bandeau.waitFor();
    await page.evaluate(() => document.fonts.ready);
    const panneau = await bandeau.evaluate((element) => {
      const texte = element.querySelector('.main-text')!;
      const style = getComputedStyle(texte.querySelector('.font-size-70')!.closest('p')!);
      return {
        hauteur: element.getBoundingClientRect().height,
        photo: getComputedStyle(element).backgroundImage,
        alignement: style.textAlign,
        position: texte.getBoundingClientRect().top,
        largeur: texte.getBoundingClientRect().width,
      };
    });
    expect(panneau.photo).toContain('/images/sos/accueil.webp');
    expect(panneau.alignement).toBe(width === 390 ? 'right' : 'left');
    // Hauteurs de référence avec les polices locales, à quelques pixels d’arrondi près.
    const hauteur = width === 390 ? 561 : width === 820 ? 740 : 690;
    expect(Math.abs(panneau.hauteur - hauteur)).toBeLessThan(5);
    if (width === 820) expect(panneau.position).toBeGreaterThan(450);
    if (width === 1440) expect(panneau.largeur).toBeLessThan(width / 2);
    await expect(page.locator('.site-header')).toHaveCSS('background-color', 'rgb(40, 117, 68)');
  }
});

test('Identité, coordonnées et réduction des mouvements', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 390, 820, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const bandeau = page.locator('.bandeau-contact');
    await expect(
      bandeau.getByRole('link', { name: 'SOS SANTÉ MENTALE ET BIEN-ÊTRE POUR TOUS' }),
    ).toBeVisible();
    await expect(bandeau.getByRole('link', { name: 'Appeler le 670 069 084' })).toHaveAttribute(
      'href',
      'tel:+237670069084',
    );
    await expect(bandeau.getByRole('link', { name: 'WhatsApp' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    await expect(page.locator('.apparition-en-attente')).toHaveCount(0);
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
    await expect(page).toHaveTitle(/SOS SANTÉ MENTALE ET BIEN-ÊTRE POUR TOUS/);
  }
});
test('Les sections apparaissent au défilement', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const sections = page.locator('.apparition-en-attente');
  await expect.poll(() => sections.count()).toBeGreaterThan(0);
  const section = await sections.last().elementHandle();
  if (!section) throw new Error('Section absente');
  await section.evaluate((el) =>
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: 'instant' }),
  );
  await expect
    .poll(() => section.evaluate((el) => el.classList.contains('apparition-en-attente')))
    .toBe(false);
});
