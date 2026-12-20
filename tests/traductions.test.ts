import { expect, it } from 'vitest';
import { traductions } from '../src/contenus/traductions';
it('fournit chaque libellé dans les deux langues avec les mêmes paramètres', () => {
  for (const valeur of Object.values(traductions)) {
    expect(valeur.fr.trim()).not.toBe('');
    expect(valeur.en.trim()).not.toBe('');
    expect(valeur.fr.match(/{\w+}/g)).toEqual(valeur.en.match(/{\w+}/g));
  }
});
