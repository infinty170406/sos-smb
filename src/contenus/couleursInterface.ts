// Palette verte de l’interface SOS SMB. Les photographies et le logo restent intacts.
const palette = new Map([
  ['1e6184', '287544'],
  ['236f77', '287544'],
  ['003e5d', '174b35'],
  ['cddeea', 'dcebdc'],
  ['494f56', '46574a'],
  ['f0f5fa', 'eaf4e9'],
]);

function vertPourRgb(r: number, g: number, b: number): number[] | null {
  const r1 = r / 255,
    g1 = g / 255,
    b1 = b / 255;
  const max = Math.max(r1, g1, b1),
    min = Math.min(r1, g1, b1);
  const delta = max - min;
  if (!delta) return null;
  const lumiere = (max + min) / 2;
  const saturation = delta / (1 - Math.abs(2 * lumiere - 1));
  let teinte =
    max === r1
      ? ((g1 - b1) / delta) % 6
      : max === g1
        ? (b1 - r1) / delta + 2
        : (r1 - g1) / delta + 4;
  teinte = (teinte * 60 + 360) % 360;
  if (teinte < 175 || teinte > 260 || saturation < 0.12) return null;

  // Une teinte verte de luminosité comparable conserve le contraste des fonds.
  const chroma = (1 - Math.abs(2 * lumiere - 1)) * Math.min(saturation, 0.65);
  const secteur = 140 / 60;
  const x = chroma * (1 - Math.abs((secteur % 2) - 1));
  const m = lumiere - chroma / 2;
  return [x + m, chroma + m, m].map((v) => Math.round(v * 255));
}

function hexVersVert(valeur: string) {
  const brut = valeur.slice(1).toLowerCase();
  if (![3, 4, 6, 8].includes(brut.length)) return valeur;
  const complet = brut.length < 5 ? [...brut].map((c) => c + c).join('') : brut;
  const base = complet.slice(0, 6);
  const alpha = complet.slice(6);
  const direct = palette.get(base);
  const rgb = vertPourRgb(
    parseInt(base.slice(0, 2), 16),
    parseInt(base.slice(2, 4), 16),
    parseInt(base.slice(4, 6), 16),
  );
  if (direct) return '#' + direct + alpha;
  if (!rgb) return valeur;
  return '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('') + alpha;
}

function recolorerValeurs(texte: string): string {
  return texte
    .replace(/#[\da-f]{3,8}(?![\da-f])/gi, hexVersVert)
    .replace(
      /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(\s*,\s*[\d.]+)?\s*\)/gi,
      (original, r, g, b, alpha = '') => {
        const hex = [r, g, b].map((v) => Number(v).toString(16).padStart(2, '0')).join('');
        const direct = palette.get(hex);
        const vert = direct
          ? [0, 2, 4].map((i) => parseInt(direct.slice(i, i + 2), 16))
          : vertPourRgb(Number(r), Number(g), Number(b));
        return vert ? (alpha ? 'rgba(' : 'rgb(') + vert.join(', ') + alpha + ')' : original;
      },
    )
    .replace(
      /(?<=[:\s,(])(?:blue|navy|cyan|teal|royalblue|skyblue|lightblue|darkblue|dodgerblue)(?=[\s;,)!}])/gi,
      (nom) =>
        ({ navy: '#174b35', darkblue: '#174b35', lightblue: '#dcebdc', skyblue: '#dcebdc' })[
          nom.toLowerCase()
        ] || '#287544',
    );
}

const cacheSvg = new Map<string, string>();
export function recolorerSvgEncode(texte: string): string {
  return texte.replace(
    /data:image\/svg\+xml(?:;charset=[^;,]+)?;base64,([a-z0-9+/=]+)/gi,
    (original, donnees) => {
      const enCache = cacheSvg.get(donnees);
      if (enCache) return enCache;
      try {
        const resultat: string =
          original.slice(0, original.length - donnees.length) +
          btoa(recolorerValeurs(atob(donnees)));
        cacheSvg.set(donnees, resultat);
        return resultat;
      } catch {
        return original;
      }
    },
  );
}

export function recolorerCss(css: string): string {
  // Les URL et les identifiants encodés ne sont pas interprétés comme des couleurs CSS.
  const urls: string[] = [];
  const valeurs = css.replace(/url\([^)]*\)/gi, (url) => {
    urls.push(recolorerSvgEncode(url));
    return '__URL_SOS_' + (urls.length - 1) + '__';
  });
  return recolorerValeurs(valeurs).replace(/__URL_SOS_(\d+)__/g, (_, index) => urls[Number(index)]);
}
