import { test, expect } from '@playwright/test';

for (const temoignage of [false, true]) {
  test(
    'Retrait du brouillon de ' + (temoignage ? 'témoignage' : 'contact') + ' et consentement',
    async ({ page }) => {
      const envois: string[] = [];
      page.on('request', (req) => {
        if (req.method() !== 'GET') envois.push(req.url());
      });
      await page.goto(temoignage ? '/association' : '/contact?motif=formation');
      if (temoignage) await page.getByText('Proposer un témoignage').click();
      const form = page.locator('form');
      if (!temoignage) {
        await expect(form.locator('select')).toHaveValue('formation');
        await form.locator('[name=courriel]').fill('essai@example.org');
      }
      await form.locator(temoignage ? '[name=auteur]' : '[name=nom]').fill('Essai');
      const texte = form.locator('textarea');
      await texte.fill('Exemple 1');
      const envoi = form.locator('[type=submit]');
      const consentement = form.locator('[name=consentement]');
      const brouillon = form.locator('a[href^="mailto:"]');
      await envoi.click();
      await expect(brouillon).toHaveCount(0);
      await consentement.check();
      await envoi.click();
      await expect(brouillon).toHaveAttribute('href', /Exemple%201/);
      await texte.fill('Exemple 2');
      await expect(brouillon).toHaveCount(0);
      await envoi.click();
      await expect(brouillon).toHaveAttribute('href', /Exemple%202/);
      await consentement.uncheck();
      await expect(brouillon).toHaveCount(0);
      expect(envois).toEqual([]);
      expect(
        await page.evaluate(() => JSON.stringify([localStorage, sessionStorage])),
      ).not.toContain('Exemple');
    },
  );
}
test('Le montant du don modifie le message préparé', async ({ page }) => {
  await page.goto('/don');
  await page.getByRole('link', { name: 'Choisir un montant' }).click();
  await expect(page.locator('#montants')).toBeInViewport();
  const choix = page.locator('.sos-choix button').first();
  await choix.click();
  await expect(choix).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#montants a[href^="https://wa.me"]')).toHaveAttribute(
    'href',
    /1000%20FCFA/,
  );
});
