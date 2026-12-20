import { describe, expect, it } from 'vitest';
import { recolorerCss, recolorerSvgEncode } from '../src/contenus/couleursInterface';

describe('palette verte de l’interface', () => {
  it('remplace les bleus et le bleu canard des sections et boutons', () => {
    expect(recolorerCss('.a{background:#1E6184;color:#FFF}.b{border-color:#236F77}'))
      .toBe('.a{background:#287544;color:#FFF}.b{border-color:#287544}');
    expect(recolorerCss('.a{color:#003E5D;background:#CDDEEA}'))
      .toBe('.a{color:#174b35;background:#dcebdc}');
  });

  it('conserve les accents dorés et les URL', () => {
    const css = '.color-blue{color:#F4B438;background:url("/images/photo.jpg#1e6184")}';
    expect(recolorerCss(css)).toBe(css);
  });

  it('adapte les dégradés et les couleurs avec transparence', () => {
    const resultat = recolorerCss('background:linear-gradient(#1e6184,rgba(240,245,250,.6))');
    expect(resultat).toContain('#287544');
    expect(resultat).toContain('rgba(234, 244, 233,.6)');
  });

  it('adapte les ornements SVG encodés sans modifier le jaune', () => {
    const svg = '<svg><path fill="#236f77" stroke="#f4b438"/></svg>';
    const url = 'data:image/svg+xml;base64,' + btoa(svg);
    const resultat = recolorerSvgEncode(url);
    expect(atob(resultat.split(',')[1])).toBe('<svg><path fill="#287544" stroke="#f4b438"/></svg>');
    expect(recolorerCss('background:url("' + url + '")')).toContain(resultat);
  });

  it('laisse les photographies intactes', () => {
    const photo = 'data:image/jpeg;base64,' + btoa('#236f77');
    expect(recolorerSvgEncode(photo)).toBe(photo);
  });
});
