import { describe, it, expect, vi } from 'vitest';
import { validerContenus, envoyerMessage } from '../src/services/api';
import { exemples } from '../src/contenus/exemples';
import { verifierOperateur } from '../src/contenus/association';

describe('Contrat avec le site public', () => {
  const contenus = exemples((fr) => fr);
  it('accepte les deux langues et les rubriques vides', () => {
    expect(validerContenus(contenus)).toBe(true);
    expect(validerContenus(exemples((_, en) => en))).toBe(true);
  });
  it('refuse les réponses incomplètes et les liens non autorisés', () => {
    expect(validerContenus({})).toBe(false);
    expect(
      validerContenus({ ...contenus, galerie: [{ legende: 'Photo', image: 'javascript:0' }] }),
    ).toBe(false);
    expect(
      validerContenus({ ...contenus, actualites: [{ ...contenus.actualites[0], id: '../x' }] }),
    ).toBe(false);
  });
  it('ne soumet aucune donnée en mode démonstration', async () => {
    vi.stubEnv('VITE_API_URL', '');
    vi.resetModules();
    const api = await import('../src/services/api');
    const appel = vi.spyOn(globalThis, 'fetch');
    try {
      const donnees: Parameters<typeof envoyerMessage>[0] = {
        nom: 'Essai',
        courriel: 'essai@example.org',
        telephone: '',
        sujet: 'information',
        message: 'Test',
        urgent: false,
        consentement: true,
      };
      await expect(api.envoyerMessage(donnees)).rejects.toThrow();
      expect(appel).not.toHaveBeenCalled();
    } finally {
      vi.restoreAllMocks();
      vi.unstubAllEnvs();
    }
  });
  it('exige un bénéficiaire et un numéro avant tout affichage de don', () => {
    expect(verifierOperateur('MTN', '670000000', '')).toEqual([]);
    expect(verifierOperateur('MTN', '123', 'Exemple')).toEqual([]);
    expect(verifierOperateur('MTN', '+237 670 000 000', 'Exemple')).toHaveLength(1);
  });
});

it('valide les coordonnées gérées par l’association et refuse un lien WhatsApp détourné', () => {
  const donnees = exemples((fr) => fr);
  const coordonnees = {
    telephones: ['670 069 084'],
    courriels: ['test@example.org'],
    whatsapp: 'https://wa.me/237670069084',
    adresse: 'Yaoundé',
  };
  expect(validerContenus({ ...donnees, coordonnees })).toBe(true);
  expect(
    validerContenus({
      ...donnees,
      coordonnees: { ...coordonnees, whatsapp: 'https://example.org' },
    }),
  ).toBe(false);
  expect(validerContenus({ ...donnees, coordonnees: { ...coordonnees, telephones: [] } })).toBe(
    false,
  );
});
