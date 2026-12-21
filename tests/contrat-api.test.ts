import { it, expect, afterEach, vi } from 'vitest';
import { exemples } from '../src/contenus/exemples';

const message = {
  nom: 'Test',
  courriel: 'exemple@example.org',
  telephone: '',
  message: 'Essai',
  urgent: false,
  sujet: 'information',
  consentement: true,
};
const temoignage = { auteur: 'Test', texte: 'Exemple', consentement: true };
async function simuler() {
  vi.stubEnv('VITE_API_URL', '/api');
  vi.resetModules();
  const fetch = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
  vi.stubGlobal('fetch', fetch);
  const api = await import('../src/services/api');
  return { api, fetch };
}
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.resetModules();
});
it('contrôle les contenus et transmet le signal d’annulation', async () => {
  const { api, fetch } = await simuler();
  const contenus = exemples((fr) => fr);
  fetch.mockResolvedValueOnce(Response.json(contenus)).mockResolvedValueOnce(Response.json({}));
  const controleur = new AbortController();
  await expect(api.chargerContenus('fr', controleur.signal)).resolves.toEqual(contenus);
  expect(fetch).toHaveBeenCalledWith(
    '/api/contenus?langue=fr',
    expect.objectContaining({ redirect: 'error', referrerPolicy: 'no-referrer' }),
  );
  controleur.abort();
  expect(fetch.mock.calls[0][1].signal.aborted).toBe(true);
  await expect(api.chargerContenus('fr', new AbortController().signal)).rejects.toThrow(
    'Contenus incompatibles',
  );
});
it('bloque les envois sans consentement avant la requête', async () => {
  const { api, fetch } = await simuler();
  await expect(api.envoyerMessage({ ...message, consentement: false })).rejects.toThrow();
  await expect(api.proposerTemoignage({ ...temoignage, consentement: false })).rejects.toThrow();
  await expect(api.modifierMention('../article', true)).rejects.toThrow();
  expect(fetch).not.toHaveBeenCalled();
});
it('transmet le JSON aux routes prévues et limite les détails des erreurs', async () => {
  const { api, fetch } = await simuler();
  await api.envoyerMessage(message);
  await api.proposerTemoignage(temoignage);
  await api.modifierMention('article', true);
  await api.modifierMention('article', false);
  expect(fetch.mock.calls.map(([url, options]) => [url, options.method, options.body])).toEqual([
    ['/api/contact', 'POST', JSON.stringify(message)],
    ['/api/temoignages', 'POST', JSON.stringify(temoignage)],
    ['/api/actualites/article/mention', 'PUT', undefined],
    ['/api/actualites/article/mention', 'DELETE', undefined],
  ]);
  fetch.mockResolvedValueOnce(new Response('Détail réservé au serveur', { status: 500 }));
  await expect(api.envoyerMessage(message)).rejects.toThrow(/^Requête refusée$/);
});
it('ne confond pas la page HTML de repli avec une confirmation du serveur', async () => {
  const { api, fetch } = await simuler();
  fetch.mockResolvedValueOnce(
    new Response('<!doctype html>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } }),
  );
  await expect(api.envoyerMessage(message)).rejects.toThrow('Requête refusée');
});
