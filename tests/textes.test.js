import { describe, expect, it } from 'vitest';
import { normaliserTexte, traduireTexte } from '../src/contenus/appliquerTextes';

describe('textes de l’accueil SOS SMB', () => {
  it('normalise les espaces pour retrouver les libellés', () => {
    expect(normaliserTexte('  ABOUT\n US  ')).toBe('ABOUT US');
    expect(traduireTexte('  ABOUT\n US  ')).toBe('  QUI SOMMES-NOUS  ');
  });

  it('adapte le contenu et les libellés accessibles', () => {
    expect(traduireTexte('StrongMinds logo')).toBe('Logo');
    expect(traduireTexte('Previous articles')).toBe('Articles précédents');
    expect(traduireTexte('Good mental health')).toBe('Parce que');
  });

  it('conserve les textes techniques inconnus', () => {
    expect(traduireTexte('https://example.org/page')).toBe('https://example.org/page');
  });
});
