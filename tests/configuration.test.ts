import { it, describe, expect } from 'vitest';
import { baseApi, origine, originesImages, imageAutorisee } from '../src/services/configuration';

describe('Configuration des services publics', () => {
  it('accepte une API locale, distante sécurisée ou absente', () => {
    expect(baseApi()).toBe('');
    expect(baseApi('/api/v1/')).toBe('/api/v1');
    expect(baseApi(' https://api.example.org/public/ ')).toBe('https://api.example.org/public');
    expect(origine('https://site.example.org/')).toBe('https://site.example.org');
  });
  it.each([
    'http://api.example.org',
    '//api.example.org',
    'https://login@api.example.org',
    'https://api.example.org?token=1',
    '/api/../contact',
  ])('rejette la base %s', (url) => {
    expect(() => baseApi(url)).toThrow();
  });
  it('limite les médias aux chemins locaux et aux origines HTTPS explicitement choisies', () => {
    const autorisees = originesImages('https://cdn.example.org, https://images.example.org/');
    expect(imageAutorisee('/images/fichier.webp', [])).toBe(true);
    expect(imageAutorisee('https://cdn.example.org/photo.webp?t=1', autorisees)).toBe(true);
    for (const url of [
      '//cdn.example.org/photo',
      '/\\autre.example.org/photo',
      'https://cdn.example.org.autre.org/photo',
      'http://cdn.example.org/photo',
      'https://user@cdn.example.org/photo',
      'data:image/svg+xml,test',
      'https://autre.example.org/img',
    ]) {
      expect(imageAutorisee(url, autorisees), url).toBe(false);
    }
    expect(() => originesImages('https://cdn.example.org/images')).toThrow();
  });
});
