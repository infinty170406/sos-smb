import photographies from './photographiesPexels.json';

type Groupe = 'ecoute' | 'communaute' | 'formation' | 'famille' | 'bien-etre' | 'travail';
const themes: [RegExp, Groupe[]][] = [
  [/travail|profession|coll[eè]gue|entreprise|bureau/i, ['travail', 'ecoute']],
  [/famill|parent|matern|enfant|aidant|p[eè]re|m[eè]re/i, ['famille', 'ecoute']],
  [
    /jeun|adolesc|scol|universit|[eé]tudiant|[eé]ducat|formation|atelier|conf[eé]rence/i,
    ['formation', 'communaute'],
  ],
  [
    /communa|associat|partenariat|inclus|solidarit|histoire|b[eé]n[eé]vole|action locale/i,
    ['communaute', 'formation'],
  ],
  [
    /stress|angoisse|anxi[eé]|repos|bien.?[êe]tre|r[eé]silience|[eé]motion|qualit[eé] de vie/i,
    ['bien-etre', 'ecoute'],
  ],
  [
    /soutien|[eé]coute|contact|psycholog|orientation|aide|pr[eé]vention|d[eé]pression/i,
    ['ecoute', 'bien-etre'],
  ],
];

export function choisirPhotographie(
  sujet: string,
  utilisations: Map<string, number>,
  position = 0,
  paysage = false,
) {
  const groupes = themes.find(([motif]) => motif.test(sujet))?.[1] || [
    'ecoute',
    'communaute',
    'bien-etre',
  ];
  let candidats = photographies.filter(
    (p) => groupes.includes(p.groupe as Groupe) && (!paysage || p.largeur >= p.hauteur),
  );
  if (!candidats.length) candidats = photographies;
  // Répartir les images d’un même thème avant de les réutiliser.
  const minimum = Math.min(...candidats.map((p) => utilisations.get(p.fichier) || 0));
  const disponibles = candidats.filter((p) => (utilisations.get(p.fichier) || 0) === minimum);
  const empreinte = Array.from(sujet).reduce((n, c) => n + (c.codePointAt(0) || 0), position * 31);
  const photo = disponibles[empreinte % disponibles.length];
  utilisations.set(photo.fichier, (utilisations.get(photo.fichier) || 0) + 1);
  return photo.fichier;
}

// Les médias fournis par l’administration restent prioritaires.
export function illustrationPublication(image: string | undefined, sujet: string, position = 0) {
  if (image && !/^\/images\/(?:sos\/|groupe\.webp|ecoute\.webp)/.test(image)) return image;
  return choisirPhotographie(sujet, new Map(), position);
}
