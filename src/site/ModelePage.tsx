import type { CSSProperties, ReactNode } from 'react';
import { recolorerCss } from '../contenus/couleursInterface';

import type { SectionReference } from '../contenus/textesInterfaces';
import ornementDroit from '../assets/ornement-droit.svg';
import ornementGauche from '../assets/ornement-gauche.svg';

function remplacerMarqueSite(texte: string) {
  return texte.replace(/strong[\s-]*minds/gi, 'SOS SMB');
}

type Contexte = {
  contenu: SectionReference;
  slots?: Record<string, ReactNode>;
  secondaire?: boolean;
};
type Liaison = {
  chemin: string;
  type: string;
  index: number;
  feuilles: { chemin: string; texte: string }[];
};
type Etat = { textes: Record<string, string>; liens: Record<string, string>; masques: Set<string> };
const nomsAttributs: Record<string, string> = {
  for: 'htmlFor',
  tabindex: 'tabIndex',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  viewbox: 'viewBox',
  preserveaspectratio: 'preserveAspectRatio',
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'fill-rule': 'fillRule',
  'clip-rule': 'clipRule',
  'clip-path': 'clipPath',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'xlink:href': 'xlinkHref',
  fetchpriority: 'fetchpriority',
};

function visuelLocal(chemin?: string) {
  if (!chemin) chemin = '/images/pexels/ecoute-01.webp';
  const adresse = chemin.startsWith('/images/')
    ? import.meta.env.BASE_URL + chemin.slice(1)
    : chemin;
  return adresse.replace(
    /[<>"'\\()\n\r]/g,
    (caractere) => '%' + caractere.charCodeAt(0).toString(16).toUpperCase(),
  );
}
function cssLocal(css: string, visuel?: string) {
  return recolorerCss(css).replaceAll('__VISUEL__', visuelLocal(visuel));
}

function styleReact(css: string): CSSProperties {
  const declarations: string[] = [];
  let debut = 0,
    profondeur = 0,
    quote = '';
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (quote) {
      if (c === quote && css[i - 1] !== '\\') quote = '';
    } else if (c === '"' || c === "'") quote = c;
    else if (c === '(') profondeur++;
    else if (c === ')') profondeur--;
    else if (c === ';' && profondeur === 0) {
      declarations.push(css.slice(debut, i));
      debut = i + 1;
    }
  }
  declarations.push(css.slice(debut));
  const style: Record<string, string> = {};
  for (const declaration of declarations) {
    const separateur = declaration.indexOf(':');
    if (separateur < 0) continue;
    const nom = declaration.slice(0, separateur).trim();
    const valeur = declaration
      .slice(separateur + 1)
      .trim()
      .replace(/\s*!important\s*$/, '');
    if (!nom || !valeur) continue;
    const cle = nom.startsWith('--')
      ? nom
      : nom
          .replace(/^-ms-/, 'ms-')
          .replace(/-([a-z])/g, (_, lettre: string) => lettre.toUpperCase());
    style[cle] = valeur;
  }
  return style as CSSProperties;
}

function attributsReact(source: Record<string, string>, contexte: Contexte) {
  const attributs: Record<string, unknown> = {};
  for (const [nom, valeur] of Object.entries(source)) {
    if (nom === 'style') attributs.style = styleReact(cssLocal(valeur, contexte.contenu.visuel));
    else if (nom === 'src') {
      attributs.src =
        valeur === '@ornement-droit'
          ? ornementDroit
          : valeur === '@ornement-gauche'
            ? ornementGauche
            : visuelLocal(contexte.contenu.visuel);
    } else attributs[nomsAttributs[nom.toLowerCase()] || nom] = valeur;
  }
  return attributs;
}

const liaisons: Record<string, Liaison[]> = {
  'about-0': [
    {
      chemin: 'about-0.1.1.0.0.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'about-0.1.1.0.0.0.0.0.0', texte: 'Qui sommes-nous' }],
    },
    {
      chemin: 'about-0.1.1.0.0.1.0.0.0.0.0.0.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'about-0.1.1.0.0.1.0.0.0.0.0.0.0.0.0.0.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute,',
        },
      ],
    },
  ],
  'about-1': [
    {
      chemin: 'about-1.1.1.0.0',
      type: 'titre',
      index: 0,
      feuilles: [
        { chemin: 'about-1.1.1.0.0.0.0', texte: 'Prévention et sensibilisation ' },
        { chemin: 'about-1.1.1.0.0.0.1.0', texte: 'Formation et ressources' },
      ],
    },
    {
      chemin: 'about-1.1.1.0.1',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'about-1.1.1.0.1.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux',
        },
      ],
    },
    {
      chemin: 'about-1.1.1.0.2',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'about-1.1.1.0.2.0.0',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de',
        },
      ],
    },
  ],
  'about-2': [
    {
      chemin: 'about-2.1.1.0.0',
      type: 'titre',
      index: 0,
      feuilles: [
        { chemin: 'about-2.1.1.0.0.0.0', texte: 'Écoute et accompagnement ' },
        { chemin: 'about-2.1.1.0.0.0.1.0', texte: 'Prévention et sensibilisation' },
      ],
    },
    {
      chemin: 'about-2.1.1.0.1.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'about-2.1.1.0.1.0.0.0.0',
          texte: 'Découvrez les ressources et les possibilités ',
        },
        { chemin: 'about-2.1.1.0.1.0.0.0.1.0', texte: 'Nous contacter' },
        {
          chemin: 'about-2.1.1.0.1.0.0.0.2',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et',
        },
      ],
    },
    {
      chemin: 'about-2.1.1.0.1.0.1',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'about-2.1.1.0.1.0.1.0.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, ',
        },
        { chemin: 'about-2.1.1.0.1.0.1.0.1.0', texte: 'Nous contacter' },
        {
          chemin: 'about-2.1.1.0.1.0.1.0.2',
          texte:
            ' Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les',
        },
      ],
    },
    {
      chemin: 'about-2.1.1.0.1.0.2',
      type: 'texte',
      index: 2,
      feuilles: [
        {
          chemin: 'about-2.1.1.0.1.0.2.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges ',
        },
        { chemin: 'about-2.1.1.0.1.0.2.0.1.0', texte: 'Nous contacter' },
        {
          chemin: 'about-2.1.1.0.1.0.2.0.2',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation.',
        },
      ],
    },
    {
      chemin: 'about-2.1.1.0.1.0.3',
      type: 'texte',
      index: 3,
      feuilles: [
        {
          chemin: 'about-2.1.1.0.1.0.3.0.0',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé',
        },
      ],
    },
    {
      chemin: 'about-2.1.1.0.1.0.4',
      type: 'texte',
      index: 4,
      feuilles: [
        {
          chemin: 'about-2.1.1.0.1.0.4.0.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par',
        },
      ],
    },
  ],
  'about-3': [
    {
      chemin: 'about-3.1.1.0.0',
      type: 'titre',
      index: 0,
      feuilles: [
        { chemin: 'about-3.1.1.0.0.0.0', texte: 'Agir ensemble ' },
        { chemin: 'about-3.1.1.0.0.0.1.0', texte: 'Notre mission' },
        { chemin: 'about-3.1.1.0.0.0.2', texte: ' Nos actions' },
      ],
    },
    {
      chemin: 'about-3.1.1.0.1.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'about-3.1.1.0.1.0.0.0.0',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale',
        },
      ],
    },
    {
      chemin: 'about-3.1.1.0.1.0.1',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'about-3.1.1.0.1.0.1.0.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources',
        },
      ],
    },
    {
      chemin: 'about-3.1.1.0.1.0.2',
      type: 'texte',
      index: 2,
      feuilles: [
        {
          chemin: 'about-3.1.1.0.1.0.2.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles',
        },
      ],
    },
  ],
  'about-4': [
    {
      chemin: 'about-4.1.1.0.0',
      type: 'titre',
      index: 0,
      feuilles: [
        { chemin: 'about-4.1.1.0.0.0.0', texte: 'Notre mission ' },
        { chemin: 'about-4.1.1.0.0.0.1.0', texte: 'Écoute et accompagnement' },
        { chemin: 'about-4.1.1.0.0.0.2', texte: ' La santé mentale' },
      ],
    },
    {
      chemin: 'about-4.1.1.0.1.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'about-4.1.1.0.1.0.0.0.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources',
        },
      ],
    },
  ],
  'about-5': [
    {
      chemin: 'about-5.1.1.0.0.0',
      type: 'titre',
      index: 0,
      feuilles: [
        { chemin: 'about-5.1.1.0.0.0.0.0', texte: 'Agir ensemble' },
        { chemin: 'about-5.1.1.0.0.0.0.3.0', texte: 'Notre mission' },
      ],
    },
    {
      chemin: 'about-5.1.1.0.1.0.0',
      type: 'texte',
      index: 0,
      feuilles: [{ chemin: 'about-5.1.1.0.1.0.0.0.0', texte: 'Nos actions associent' }],
    },
    {
      chemin: 'about-5.1.1.0.1.0.1',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'about-5.1.1.0.1.0.1.0.0',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour',
        },
      ],
    },
    {
      chemin: 'about-5.1.1.0.1.1.0',
      type: 'texte',
      index: 2,
      feuilles: [
        {
          chemin: 'about-5.1.1.0.1.1.0.0.0',
          texte: 'Découvrez les ressources et les possibilités',
        },
      ],
    },
    {
      chemin: 'about-5.1.1.0.1.1.1',
      type: 'texte',
      index: 3,
      feuilles: [
        {
          chemin: 'about-5.1.1.0.1.1.1.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles',
        },
      ],
    },
    {
      chemin: 'about-5.1.1.0.1.2.0',
      type: 'texte',
      index: 4,
      feuilles: [{ chemin: 'about-5.1.1.0.1.2.0.0.0', texte: 'SOS SMB accompagne' }],
    },
    {
      chemin: 'about-5.1.1.0.1.2.1',
      type: 'texte',
      index: 5,
      feuilles: [
        {
          chemin: 'about-5.1.1.0.1.2.1.0.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention,',
        },
      ],
    },
    {
      chemin: 'about-5.1.1.0.1.3.0',
      type: 'texte',
      index: 6,
      feuilles: [{ chemin: 'about-5.1.1.0.1.3.0.0.0', texte: 'La santé mentale est un' }],
    },
    {
      chemin: 'about-5.1.1.0.1.3.1',
      type: 'texte',
      index: 7,
      feuilles: [
        {
          chemin: 'about-5.1.1.0.1.3.1.0.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association.',
        },
      ],
    },
    {
      chemin: 'about-5.1.1.0.1.4.0',
      type: 'texte',
      index: 8,
      feuilles: [{ chemin: 'about-5.1.1.0.1.4.0.0.0', texte: 'Ensemble, nous favorisons' }],
    },
    {
      chemin: 'about-5.1.1.0.1.4.1',
      type: 'texte',
      index: 9,
      feuilles: [
        {
          chemin: 'about-5.1.1.0.1.4.1.0.0',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être.',
        },
      ],
    },
  ],
  'about-6': [
    {
      chemin: 'about-6.1.1.0.0.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'about-6.1.1.0.0.0.0.0',
          texte: 'Nos actions associent écoute, prévention, sensibilisation et formation. Nos',
        },
      ],
    },
    {
      chemin: 'about-6.1.1.0.1.0.0',
      type: 'action',
      index: 0,
      feuilles: [{ chemin: 'about-6.1.1.0.1.0.0.0', texte: 'Nous contacter' }],
    },
  ],
  'who-we-are-1': [
    {
      chemin: 'who-we-are-1.1.1.0.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'who-we-are-1.1.1.0.0.0', texte: 'Écoute et accompagnement' }],
    },
    {
      chemin: 'who-we-are-1.1.1.0.2',
      type: 'titre',
      index: 1,
      feuilles: [{ chemin: 'who-we-are-1.1.1.0.2.0', texte: 'Prévention et sensibilisation' }],
    },
    {
      chemin: 'who-we-are-1.1.1.0.3',
      type: 'titre',
      index: 2,
      feuilles: [{ chemin: 'who-we-are-1.1.1.0.3.0', texte: 'Prévention et sensibilisation' }],
    },
    {
      chemin: 'who-we-are-1.1.1.0.4',
      type: 'titre',
      index: 3,
      feuilles: [{ chemin: 'who-we-are-1.1.1.0.4.0', texte: 'Écoute et accompagnement' }],
    },
    {
      chemin: 'who-we-are-1.1.1.0.5',
      type: 'titre',
      index: 4,
      feuilles: [{ chemin: 'who-we-are-1.1.1.0.5.0', texte: 'Prévention et sensibilisation' }],
    },
    {
      chemin: 'who-we-are-1.1.1.0.6',
      type: 'titre',
      index: 5,
      feuilles: [{ chemin: 'who-we-are-1.1.1.0.6.0', texte: 'Notre mission' }],
    },
    {
      chemin: 'who-we-are-1.1.1.0.7',
      type: 'titre',
      index: 6,
      feuilles: [{ chemin: 'who-we-are-1.1.1.0.7.0', texte: 'Agir ensemble' }],
    },
    {
      chemin: 'who-we-are-1.1.1.0.8',
      type: 'titre',
      index: 7,
      feuilles: [{ chemin: 'who-we-are-1.1.1.0.8.0', texte: 'Écoute et accompagnement' }],
    },
    {
      chemin: 'who-we-are-1.1.1.0.9',
      type: 'titre',
      index: 8,
      feuilles: [{ chemin: 'who-we-are-1.1.1.0.9.0', texte: 'Formation et ressources' }],
    },
  ],
  'depression-treatment-0': [
    {
      chemin: 'depression-treatment-0.1.1.0.0.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'depression-treatment-0.1.1.0.0.0.0.0', texte: 'Notre mission' }],
    },
    {
      chemin: 'depression-treatment-0.1.1.0.0.1',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'depression-treatment-0.1.1.0.0.1.0.0.0',
          texte: 'Nos actions associent écoute, prévention, sensibilisation et',
        },
      ],
    },
  ],
  'depression-treatment-1': [
    {
      chemin: 'depression-treatment-1.1.1.0.0.0.0',
      type: 'texte',
      index: 0,
      feuilles: [{ chemin: 'depression-treatment-1.1.1.0.0.0.0.0.0.0', texte: 'La' }],
    },
    {
      chemin: 'depression-treatment-1.1.1.0.0.0.1',
      type: 'texte',
      index: 1,
      feuilles: [
        { chemin: 'depression-treatment-1.1.1.0.0.0.1.0.0.0', texte: 'Découvrez les' },
        { chemin: 'depression-treatment-1.1.1.0.0.0.1.0.0.1.0', texte: 'Ensemble, ' },
        { chemin: 'depression-treatment-1.1.1.0.0.0.1.0.0.2', texte: ' SOS SMB ' },
        { chemin: 'depression-treatment-1.1.1.0.0.0.1.0.0.3.0', texte: 'Nos' },
      ],
    },
    {
      chemin: 'depression-treatment-1.1.1.0.0.0.2',
      type: 'texte',
      index: 2,
      feuilles: [
        {
          chemin: 'depression-treatment-1.1.1.0.0.0.2.0.0',
          texte: 'La santé mentale est un droit pour',
        },
        {
          chemin: 'depression-treatment-1.1.1.0.0.0.2.0.2',
          texte:
            '\nDécouvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités ',
        },
      ],
    },
    {
      chemin: 'depression-treatment-1.1.1.0.1.0.0',
      type: 'texte',
      index: 3,
      feuilles: [
        { chemin: 'depression-treatment-1.1.1.0.1.0.0.0.0.0', texte: 'Ensemble, nous favorisons' },
        {
          chemin: 'depression-treatment-1.1.1.0.1.0.0.0.1',
          texte:
            ' SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans ',
        },
      ],
    },
  ],
  'depression-treatment-2': [
    {
      chemin: 'depression-treatment-2.1.1.0.0',
      type: 'titre',
      index: 0,
      feuilles: [
        { chemin: 'depression-treatment-2.1.1.0.0.0.0', texte: 'Écoute et accompagnement' },
      ],
    },
    {
      chemin: 'depression-treatment-2.1.1.0.1',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'depression-treatment-2.1.1.0.1.0.0',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale',
        },
      ],
    },
    {
      chemin: 'depression-treatment-2.1.1.0.2',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'depression-treatment-2.1.1.0.2.0.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. ',
        },
      ],
    },
    {
      chemin: 'depression-treatment-2.1.1.0.3',
      type: 'texte',
      index: 2,
      feuilles: [
        {
          chemin: 'depression-treatment-2.1.1.0.3.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des',
        },
        {
          chemin: 'depression-treatment-2.1.1.0.3.3.0.0',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et',
        },
      ],
    },
  ],
  'depression-treatment-3': [
    {
      chemin: 'depression-treatment-3.1.1.0.0.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'depression-treatment-3.1.1.0.0.0.0.0',
          texte: 'Nos actions associent écoute, prévention, sensibilisation et formation. Nos',
        },
      ],
    },
    {
      chemin: 'depression-treatment-3.1.1.0.1.0.0',
      type: 'action',
      index: 0,
      feuilles: [{ chemin: 'depression-treatment-3.1.1.0.1.0.0.0', texte: 'Découvrir' }],
    },
  ],
  'depression-treatment-4': [
    {
      chemin: 'depression-treatment-4.1.1.0.0.0',
      type: 'titre',
      index: 0,
      feuilles: [
        { chemin: 'depression-treatment-4.1.1.0.0.0.0.0', texte: 'Formation et ressources' },
      ],
    },
  ],
  'depression-treatment-5': [
    {
      chemin: 'depression-treatment-5.1.1.0.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'depression-treatment-5.1.1.0.0.0.0', texte: 'Agir ensemble' }],
    },
    {
      chemin: 'depression-treatment-5.1.1.0.1',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'depression-treatment-5.1.1.0.1.0.0.0',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être.',
        },
        { chemin: 'depression-treatment-5.1.1.0.1.0.1.0', texte: 'Nos actions associent' },
        {
          chemin: 'depression-treatment-5.1.1.0.1.0.2.0',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La',
        },
      ],
    },
    {
      chemin: 'depression-treatment-5.1.1.0.2',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'depression-treatment-5.1.1.0.2.0.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées ',
        },
      ],
    },
    {
      chemin: 'depression-treatment-5.1.1.0.3',
      type: 'texte',
      index: 2,
      feuilles: [
        {
          chemin: 'depression-treatment-5.1.1.0.3.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles ',
        },
      ],
    },
    {
      chemin: 'depression-treatment-5.1.1.0.4',
      type: 'texte',
      index: 3,
      feuilles: [
        {
          chemin: 'depression-treatment-5.1.1.0.4.0.0',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne ',
        },
      ],
    },
    {
      chemin: 'depression-treatment-5.1.1.0.6.0',
      type: 'action',
      index: 0,
      feuilles: [{ chemin: 'depression-treatment-5.1.1.0.6.0.0', texte: 'Découvrir' }],
    },
  ],
  'depression-treatment-6': [
    {
      chemin: 'depression-treatment-6.1.1.0.0.0.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'depression-treatment-6.1.1.0.0.0.0.0.0.0.0',
          texte: 'La santé mentale est un droit',
        },
      ],
    },
    {
      chemin: 'depression-treatment-6.1.1.0.0.0.0.1',
      type: 'titre',
      index: 0,
      feuilles: [
        {
          chemin: 'depression-treatment-6.1.1.0.0.0.0.1.0.0.0.0',
          texte: 'Formation et ressources ',
        },
        { chemin: 'depression-treatment-6.1.1.0.0.0.0.1.0.0.0.1.0', texte: 'Agir ensemble' },
        {
          chemin: 'depression-treatment-6.1.1.0.0.0.0.1.0.0.0.2',
          texte: ' SOS SMB accompagne les',
        },
      ],
    },
    {
      chemin: 'depression-treatment-6.1.1.1.0.0.0',
      type: 'action',
      index: 0,
      feuilles: [{ chemin: 'depression-treatment-6.1.1.1.0.0.0.0', texte: 'En savoir plus' }],
    },
  ],
  'depression-treatment-7': [
    {
      chemin: 'depression-treatment-7.1.1.0.0.0.0',
      type: 'texte',
      index: 0,
      feuilles: [{ chemin: 'depression-treatment-7.1.1.0.0.0.0.0', texte: 'La santé mentale' }],
    },
    {
      chemin: 'depression-treatment-7.1.1.0.1.0.0',
      type: 'action',
      index: 0,
      feuilles: [{ chemin: 'depression-treatment-7.1.1.0.1.0.0.0', texte: 'En savoir plus' }],
    },
  ],
  'depression-treatment-8': [],
  'scaling-through-partnerships-2': [
    {
      chemin: 'scaling-through-partnerships-2.1.1.0.0',
      type: 'titre',
      index: 0,
      feuilles: [
        { chemin: 'scaling-through-partnerships-2.1.1.0.0.0.0', texte: 'Formation et ressources' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-2.1.1.0.1',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'scaling-through-partnerships-2.1.1.0.1.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-2.1.1.0.2.0',
      type: 'texte',
      index: 1,
      feuilles: [
        { chemin: 'scaling-through-partnerships-2.1.1.0.2.0.0.0.0', texte: 'SOS SMB' },
        {
          chemin: 'scaling-through-partnerships-2.1.1.0.2.0.0.2',
          texte:
            '\nNos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute,',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-2.1.1.0.2.1',
      type: 'texte',
      index: 2,
      feuilles: [
        { chemin: 'scaling-through-partnerships-2.1.1.0.2.1.0.0.0', texte: 'La santé mentale' },
        {
          chemin: 'scaling-through-partnerships-2.1.1.0.2.1.0.2',
          texte:
            '\nDécouvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-2.1.1.0.2.2',
      type: 'texte',
      index: 3,
      feuilles: [
        {
          chemin: 'scaling-through-partnerships-2.1.1.0.2.2.0.0.0',
          texte: 'Ensemble, nous favorisons des',
        },
        {
          chemin: 'scaling-through-partnerships-2.1.1.0.2.2.0.2',
          texte:
            '\nSOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-2.1.1.0.2.3',
      type: 'texte',
      index: 4,
      feuilles: [
        { chemin: 'scaling-through-partnerships-2.1.1.0.2.3.0.0.0', texte: 'Nos' },
        {
          chemin: 'scaling-through-partnerships-2.1.1.0.2.3.0.2',
          texte:
            '\nLa santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-2.1.1.0.2.4',
      type: 'texte',
      index: 5,
      feuilles: [
        { chemin: 'scaling-through-partnerships-2.1.1.0.2.4.0.0.0', texte: 'Découvrez' },
        {
          chemin: 'scaling-through-partnerships-2.1.1.0.2.4.0.2',
          texte:
            '\nEnsemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et',
        },
      ],
    },
  ],
  'scaling-through-partnerships-3': [
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.0.0',
      type: 'titre',
      index: 0,
      feuilles: [
        { chemin: 'scaling-through-partnerships-3.1.1.0.0.0.0.0', texte: 'Nos partenariats' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.0.0.0',
      type: 'titre',
      index: 1,
      feuilles: [
        { chemin: 'scaling-through-partnerships-3.1.1.0.1.0.0.0.0.0.0', texte: 'Découvrir' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.0.0.0.0',
      type: 'lien-titre',
      index: 0,
      feuilles: [],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.0.1',
      type: 'texte',
      index: 0,
      feuilles: [{ chemin: 'scaling-through-partnerships-3.1.1.0.1.0.1.0.0', texte: 'La santé' }],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.0.2',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'scaling-through-partnerships-3.1.1.0.1.0.2.0.0',
          texte: 'Découvrez les ressources et',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.0.3',
      type: 'texte',
      index: 2,
      feuilles: [
        { chemin: 'scaling-through-partnerships-3.1.1.0.1.0.3.0.0', texte: 'Ensemble, nous' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.0.4',
      type: 'texte',
      index: 3,
      feuilles: [{ chemin: 'scaling-through-partnerships-3.1.1.0.1.0.4.0.0', texte: 'SOS SMB' }],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.0.5',
      type: 'texte',
      index: 4,
      feuilles: [
        { chemin: 'scaling-through-partnerships-3.1.1.0.1.0.5.0.0', texte: 'Nos actions' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.0.6',
      type: 'texte',
      index: 5,
      feuilles: [{ chemin: 'scaling-through-partnerships-3.1.1.0.1.0.6.0.0', texte: 'La santé' }],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.1.0.0',
      type: 'titre',
      index: 2,
      feuilles: [
        { chemin: 'scaling-through-partnerships-3.1.1.0.1.1.0.0.0.0.0', texte: 'Nous contacter' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.1.0.0.0',
      type: 'lien-titre',
      index: 1,
      feuilles: [],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.1.1',
      type: 'texte',
      index: 6,
      feuilles: [
        {
          chemin: 'scaling-through-partnerships-3.1.1.0.1.1.1.0.0',
          texte: 'Ensemble, nous favorisons',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.1.2',
      type: 'texte',
      index: 7,
      feuilles: [
        {
          chemin: 'scaling-through-partnerships-3.1.1.0.1.1.2.0.0',
          texte: 'SOS SMB accompagne les personnes',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.1.3',
      type: 'texte',
      index: 8,
      feuilles: [
        {
          chemin: 'scaling-through-partnerships-3.1.1.0.1.1.3.0.0',
          texte: 'Nos actions associent',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.1.4',
      type: 'texte',
      index: 9,
      feuilles: [
        {
          chemin: 'scaling-through-partnerships-3.1.1.0.1.1.4.0.0',
          texte: 'La santé mentale est un droit pour',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.1.5',
      type: 'texte',
      index: 10,
      feuilles: [
        {
          chemin: 'scaling-through-partnerships-3.1.1.0.1.1.5.0.0',
          texte: 'Découvrez les ressources et les',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.2.0.0',
      type: 'titre',
      index: 3,
      feuilles: [
        { chemin: 'scaling-through-partnerships-3.1.1.0.1.2.0.0.0.0.0', texte: 'Nous contacter' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.2.0.0.0',
      type: 'lien-titre',
      index: 2,
      feuilles: [],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.2.1',
      type: 'texte',
      index: 11,
      feuilles: [
        { chemin: 'scaling-through-partnerships-3.1.1.0.1.2.1.0.0', texte: 'SOS SMB accompagne' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.2.2',
      type: 'texte',
      index: 12,
      feuilles: [
        {
          chemin: 'scaling-through-partnerships-3.1.1.0.1.2.2.0.0',
          texte: 'Nos actions associent',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.2.3',
      type: 'texte',
      index: 13,
      feuilles: [
        {
          chemin: 'scaling-through-partnerships-3.1.1.0.1.2.3.0.0',
          texte: 'La santé mentale est un droit pour',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.2.4',
      type: 'texte',
      index: 14,
      feuilles: [
        {
          chemin: 'scaling-through-partnerships-3.1.1.0.1.2.4.0.0',
          texte: 'Découvrez les ressources et',
        },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.3.0.0',
      type: 'titre',
      index: 4,
      feuilles: [
        { chemin: 'scaling-through-partnerships-3.1.1.0.1.3.0.0.0.0.0', texte: 'Découvrir' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.3.0.0.0',
      type: 'lien-titre',
      index: 3,
      feuilles: [],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.3.1',
      type: 'texte',
      index: 15,
      feuilles: [
        { chemin: 'scaling-through-partnerships-3.1.1.0.1.3.1.0.0', texte: 'SOS SMB accompagne' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.4.0.0',
      type: 'titre',
      index: 5,
      feuilles: [
        { chemin: 'scaling-through-partnerships-3.1.1.0.1.4.0.0.0.0.0.0', texte: 'En savoir plus' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.4.0.0.0',
      type: 'lien-titre',
      index: 4,
      feuilles: [],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.4.1',
      type: 'texte',
      index: 16,
      feuilles: [
        { chemin: 'scaling-through-partnerships-3.1.1.0.1.4.1.0.0', texte: 'La santé mentale' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.5.0.0',
      type: 'titre',
      index: 6,
      feuilles: [
        { chemin: 'scaling-through-partnerships-3.1.1.0.1.5.0.0.0.0.0.0', texte: 'Nous contacter' },
      ],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.5.0.0.0',
      type: 'lien-titre',
      index: 5,
      feuilles: [],
    },
    {
      chemin: 'scaling-through-partnerships-3.1.1.0.1.5.1',
      type: 'texte',
      index: 17,
      feuilles: [
        {
          chemin: 'scaling-through-partnerships-3.1.1.0.1.5.1.0.0',
          texte: 'Ensemble, nous favorisons',
        },
      ],
    },
  ],
  'strongminds-faqs-1': [
    {
      chemin: 'strongminds-faqs-1.1.1.0.0.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'strongminds-faqs-1.1.1.0.0.0.0.0.0.0',
          texte: 'La santé mentale est un droit pour tous et mérite une ',
        },
      ],
    },
    {
      chemin: 'strongminds-faqs-1.1.1.0.0.0.1',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'strongminds-faqs-1.1.1.0.0.0.1.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien',
        },
      ],
    },
    {
      chemin: 'strongminds-faqs-1.1.1.0.0.0.2',
      type: 'texte',
      index: 2,
      feuilles: [
        { chemin: 'strongminds-faqs-1.1.1.0.0.0.2.0.0.0', texte: 'Ensemble, nous favorisons des ' },
      ],
    },
    {
      chemin: 'strongminds-faqs-1.1.1.0.0.0.3',
      type: 'texte',
      index: 3,
      feuilles: [
        {
          chemin: 'strongminds-faqs-1.1.1.0.0.0.3.0',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche',
        },
      ],
    },
    {
      chemin: 'strongminds-faqs-1.1.1.0.0.0.4',
      type: 'texte',
      index: 4,
      feuilles: [
        {
          chemin: 'strongminds-faqs-1.1.1.0.0.0.4.0.0.0',
          texte: 'Nos actions associent écoute, prévention, sensibilisation et formation. Nos ',
        },
      ],
    },
    {
      chemin: 'strongminds-faqs-1.1.1.0.0.0.5',
      type: 'texte',
      index: 5,
      feuilles: [
        {
          chemin: 'strongminds-faqs-1.1.1.0.0.0.5.0',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une',
        },
      ],
    },
    {
      chemin: 'strongminds-faqs-1.1.1.0.0.0.6',
      type: 'texte',
      index: 6,
      feuilles: [
        {
          chemin: 'strongminds-faqs-1.1.1.0.0.0.6.0.0.0',
          texte: 'Découvrez les ressources et les possibilités de soutien proposées par ',
        },
      ],
    },
    {
      chemin: 'strongminds-faqs-1.1.1.0.0.0.7',
      type: 'texte',
      index: 7,
      feuilles: [
        {
          chemin: 'strongminds-faqs-1.1.1.0.0.0.7.0',
          texte: 'Ensemble, nous favorisons des échanges respectueux ',
        },
        { chemin: 'strongminds-faqs-1.1.1.0.0.0.7.1.0', texte: 'En savoir plus' },
        { chemin: 'strongminds-faqs-1.1.1.0.0.0.7.2', texte: 'Nos' },
      ],
    },
  ],
  'why-mental-health-0': [
    {
      chemin: 'why-mental-health-0.1.1.0.0.0',
      type: 'texte',
      index: 0,
      feuilles: [{ chemin: 'why-mental-health-0.1.1.0.0.0.0.0.0', texte: 'Titre' }],
    },
  ],
  'why-mental-health-1': [
    {
      chemin: 'why-mental-health-1.1.1.0.0.0.0',
      type: 'texte',
      index: 0,
      feuilles: [{ chemin: 'why-mental-health-1.1.1.0.0.0.0.0.0.0.0', texte: 'SOS SMB' }],
    },
    {
      chemin: 'why-mental-health-1.1.1.0.0.0.1',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'why-mental-health-1.1.1.0.0.0.1.0.0',
          texte: 'Nos actions associent écoute, prévention, sensibilisation et formation.',
        },
      ],
    },
    {
      chemin: 'why-mental-health-1.1.1.0.1.0.0',
      type: 'texte',
      index: 2,
      feuilles: [
        { chemin: 'why-mental-health-1.1.1.0.1.0.0.0.0', texte: 'La santé mentale' },
        { chemin: 'why-mental-health-1.1.1.0.1.0.0.1', texte: 'Découvrez les ressources et' },
      ],
    },
    {
      chemin: 'why-mental-health-1.1.1.0.1.0.1',
      type: 'texte',
      index: 3,
      feuilles: [
        {
          chemin: 'why-mental-health-1.1.1.0.1.0.1.0.0',
          texte: 'Ensemble, nous favorisons des échanges',
        },
        {
          chemin: 'why-mental-health-1.1.1.0.1.0.1.1',
          texte: 'SOS SMB accompagne les personnes et les communautés',
        },
      ],
    },
    {
      chemin: 'why-mental-health-1.1.1.0.1.0.2',
      type: 'texte',
      index: 4,
      feuilles: [
        { chemin: 'why-mental-health-1.1.1.0.1.0.2.0.0', texte: 'Nos actions associent' },
        { chemin: 'why-mental-health-1.1.1.0.1.0.2.1', texte: 'La santé mentale est un droit' },
      ],
    },
  ],
  'why-mental-health-2': [
    {
      chemin: 'why-mental-health-2.1.1.0.0.0.0',
      type: 'titre',
      index: 0,
      feuilles: [
        { chemin: 'why-mental-health-2.1.1.0.0.0.0.0.0', texte: 'Formation et ressources' },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.0.0.1',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'why-mental-health-2.1.1.0.0.0.1.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des',
        },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.0.0.2',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'why-mental-health-2.1.1.0.0.0.2.0.0',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB ',
        },
        {
          chemin: 'why-mental-health-2.1.1.0.0.0.2.1.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute,',
        },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.0',
      type: 'titre',
      index: 1,
      feuilles: [
        { chemin: 'why-mental-health-2.1.1.0.1.0.0.0.0', texte: 'Prévention et sensibilisation' },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.0',
      type: 'texte',
      index: 2,
      feuilles: [{ chemin: 'why-mental-health-2.1.1.0.1.0.1.0.0.0', texte: 'Découvrez les' }],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.1',
      type: 'texte',
      index: 3,
      feuilles: [
        { chemin: 'why-mental-health-2.1.1.0.1.0.1.1.0.0', texte: 'Ensemble, nous favorisons des' },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.2',
      type: 'texte',
      index: 4,
      feuilles: [{ chemin: 'why-mental-health-2.1.1.0.1.0.1.2.0.0', texte: 'SOS SMB accompagne' }],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.3',
      type: 'texte',
      index: 5,
      feuilles: [
        { chemin: 'why-mental-health-2.1.1.0.1.0.1.3.0.0', texte: 'Nos actions associent écoute,' },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.4',
      type: 'texte',
      index: 6,
      feuilles: [
        {
          chemin: 'why-mental-health-2.1.1.0.1.0.1.4.0.0',
          texte: 'La santé mentale est un droit pour tous et',
        },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.5',
      type: 'texte',
      index: 7,
      feuilles: [
        {
          chemin: 'why-mental-health-2.1.1.0.1.0.1.5.0.0',
          texte: 'Découvrez les ressources et les possibilités',
        },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.6',
      type: 'texte',
      index: 8,
      feuilles: [
        {
          chemin: 'why-mental-health-2.1.1.0.1.0.1.6.0.0',
          texte: 'Ensemble, nous favorisons des échanges respectueux',
        },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.7',
      type: 'texte',
      index: 9,
      feuilles: [
        { chemin: 'why-mental-health-2.1.1.0.1.0.1.7.0.0', texte: 'SOS SMB accompagne les' },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.8',
      type: 'texte',
      index: 10,
      feuilles: [
        { chemin: 'why-mental-health-2.1.1.0.1.0.1.8.0.0', texte: 'Nos actions associent écoute,' },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.9',
      type: 'texte',
      index: 11,
      feuilles: [
        { chemin: 'why-mental-health-2.1.1.0.1.0.1.9.0.0', texte: 'La santé mentale est' },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.10',
      type: 'texte',
      index: 12,
      feuilles: [
        {
          chemin: 'why-mental-health-2.1.1.0.1.0.1.10.0.0',
          texte: 'Découvrez les ressources et les possibilités de soutien proposées par',
        },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.11',
      type: 'texte',
      index: 13,
      feuilles: [
        {
          chemin: 'why-mental-health-2.1.1.0.1.0.1.11.0.0',
          texte: 'Ensemble, nous favorisons des échanges respectueux et accessibles à',
        },
      ],
    },
    {
      chemin: 'why-mental-health-2.1.1.0.1.0.1.12',
      type: 'texte',
      index: 14,
      feuilles: [
        {
          chemin: 'why-mental-health-2.1.1.0.1.0.1.12.0.0',
          texte: 'SOS SMB accompagne les personnes et les',
        },
      ],
    },
  ],
  'why-mental-health-3': [
    {
      chemin: 'why-mental-health-3.1.1.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        { chemin: 'why-mental-health-3.1.1.0.0.0.0.0', texte: 'Nos actions associent' },
        { chemin: 'why-mental-health-3.1.1.0.0.0.0.2', texte: '\nLa santé mentale' },
      ],
    },
    {
      chemin: 'why-mental-health-3.1.1.0.1',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'why-mental-health-3.1.1.0.1.0.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées',
        },
      ],
    },
    {
      chemin: 'why-mental-health-3.1.1.0.2',
      type: 'texte',
      index: 2,
      feuilles: [
        {
          chemin: 'why-mental-health-3.1.1.0.2.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles',
        },
      ],
    },
    {
      chemin: 'why-mental-health-3.1.1.0.3',
      type: 'texte',
      index: 3,
      feuilles: [
        {
          chemin: 'why-mental-health-3.1.1.0.3.0.0',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche',
        },
      ],
    },
  ],
  'why-mental-health-4': [
    {
      chemin: 'why-mental-health-4.1.1.0.0.0',
      type: 'titre',
      index: 0,
      feuilles: [
        { chemin: 'why-mental-health-4.1.1.0.0.0.0.0', texte: 'Écoute et accompagnement' },
      ],
    },
    {
      chemin: 'why-mental-health-4.1.1.0.1.0.1',
      type: 'texte',
      index: 0,
      feuilles: [
        { chemin: 'why-mental-health-4.1.1.0.1.0.1.0.0.0', texte: 'Découvrez' },
        {
          chemin: 'why-mental-health-4.1.1.0.1.0.1.1',
          texte: ' La santé mentale est un droit pour tous et',
        },
      ],
    },
    {
      chemin: 'why-mental-health-4.1.1.0.1.1.1',
      type: 'texte',
      index: 1,
      feuilles: [
        { chemin: 'why-mental-health-4.1.1.0.1.1.1.0.0.0', texte: 'SOS' },
        {
          chemin: 'why-mental-health-4.1.1.0.1.1.1.1',
          texte: ' Ensemble, nous favorisons des échanges respectueux et accessibles à',
        },
      ],
    },
  ],
  'why-mental-health-5': [
    {
      chemin: 'why-mental-health-5.1.1.0.0.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'why-mental-health-5.1.1.0.0.0.0.0',
          texte: 'Nos actions associent écoute, prévention, sensibilisation et',
        },
      ],
    },
    {
      chemin: 'why-mental-health-5.1.1.0.1.0.0',
      type: 'action',
      index: 0,
      feuilles: [{ chemin: 'why-mental-health-5.1.1.0.1.0.0.0', texte: 'En savoir plus' }],
    },
  ],
  'why-mental-health-6': [
    {
      chemin: 'why-mental-health-6.1.1.0.0.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.0.0.0.0', texte: 'Formation et ressources' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.0.0',
      type: 'texte',
      index: 0,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.0.0.0.0', texte: 'Ensemble,' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.0.1',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'why-mental-health-6.1.1.0.1.0.1.0.0',
          texte: 'SOS SMB accompagne les personnes et',
        },
      ],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.0.2',
      type: 'texte',
      index: 2,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.0.2.0.0.0', texte: 'EN SAVOIR PLUS' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.1.0',
      type: 'texte',
      index: 3,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.1.0.0.0', texte: 'La' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.1.1',
      type: 'texte',
      index: 4,
      feuilles: [
        {
          chemin: 'why-mental-health-6.1.1.0.1.1.1.0.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association.',
        },
      ],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.1.2',
      type: 'texte',
      index: 5,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.1.2.0.0.0', texte: 'EN SAVOIR PLUS' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.2.0',
      type: 'texte',
      index: 6,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.2.0.0.0', texte: 'SOS' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.2.1',
      type: 'texte',
      index: 7,
      feuilles: [
        {
          chemin: 'why-mental-health-6.1.1.0.1.2.1.0.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent',
        },
      ],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.2.2',
      type: 'texte',
      index: 8,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.2.2.0.0.0', texte: 'EN SAVOIR PLUS' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.3.0',
      type: 'texte',
      index: 9,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.3.0.0.0', texte: 'Découvrez' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.3.1',
      type: 'texte',
      index: 10,
      feuilles: [
        {
          chemin: 'why-mental-health-6.1.1.0.1.3.1.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous',
        },
      ],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.3.2',
      type: 'texte',
      index: 11,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.3.2.0.0.0', texte: 'EN SAVOIR PLUS' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.4.0',
      type: 'texte',
      index: 12,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.4.0.0.0', texte: 'Nos actions' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.4.1',
      type: 'texte',
      index: 13,
      feuilles: [
        {
          chemin: 'why-mental-health-6.1.1.0.1.4.1.0.0',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La',
        },
      ],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.4.2',
      type: 'texte',
      index: 14,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.4.2.0.0.0', texte: 'EN SAVOIR PLUS' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.5.0',
      type: 'texte',
      index: 15,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.5.0.0.0', texte: 'Ensemble,' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.5.1',
      type: 'texte',
      index: 16,
      feuilles: [
        {
          chemin: 'why-mental-health-6.1.1.0.1.5.1.0.0',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS',
        },
      ],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.5.2',
      type: 'texte',
      index: 17,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.5.2.0.0.0', texte: 'EN SAVOIR PLUS' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.6.0',
      type: 'texte',
      index: 18,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.6.0.0.0', texte: 'La santé' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.6.1',
      type: 'texte',
      index: 19,
      feuilles: [
        {
          chemin: 'why-mental-health-6.1.1.0.1.6.1.0.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les',
        },
      ],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.6.2',
      type: 'texte',
      index: 20,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.6.2.0.0.0', texte: 'EN SAVOIR PLUS' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.7.0',
      type: 'texte',
      index: 21,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.7.0.0.0', texte: 'SOS' }],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.7.1',
      type: 'texte',
      index: 22,
      feuilles: [
        {
          chemin: 'why-mental-health-6.1.1.0.1.7.1.0.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention,',
        },
      ],
    },
    {
      chemin: 'why-mental-health-6.1.1.0.1.7.2',
      type: 'texte',
      index: 23,
      feuilles: [{ chemin: 'why-mental-health-6.1.1.0.1.7.2.0.0.0', texte: 'EN SAVOIR PLUS' }],
    },
  ],
  'evidence-2': [
    {
      chemin: 'evidence-2.1.1.0.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        { chemin: 'evidence-2.1.1.0.0.0.0.0.0.0', texte: 'Nos ' },
        { chemin: 'evidence-2.1.1.0.0.0.0.0.0.1.0', texte: 'La' },
      ],
    },
    {
      chemin: 'evidence-2.1.1.0.1.0.0.0',
      type: 'titre',
      index: 0,
      feuilles: [
        { chemin: 'evidence-2.1.1.0.1.0.0.0.0.0.0.0', texte: 'Ressources' },
        { chemin: 'evidence-2.1.1.0.1.0.0.0.1.0', texte: 'Ressources' },
      ],
    },
    {
      chemin: 'evidence-2.1.1.0.1.0.1',
      type: 'texte',
      index: 1,
      feuilles: [
        { chemin: 'evidence-2.1.1.0.1.0.1.0.0', texte: 'SOS SMB' },
        { chemin: 'evidence-2.1.1.0.1.0.1.0.2', texte: '\nNos actions associent' },
      ],
    },
    {
      chemin: 'evidence-2.1.1.0.1.1.0.0',
      type: 'titre',
      index: 1,
      feuilles: [{ chemin: 'evidence-2.1.1.0.1.1.0.0.0.0.0.0.0', texte: 'Ressources' }],
    },
    {
      chemin: 'evidence-2.1.1.0.1.1.1',
      type: 'texte',
      index: 2,
      feuilles: [
        {
          chemin: 'evidence-2.1.1.0.1.1.1.0.0',
          texte: 'Découvrez les ressources et les possibilités de soutien',
        },
      ],
    },
    {
      chemin: 'evidence-2.1.1.0.1.2.0.0',
      type: 'texte',
      index: 3,
      feuilles: [{ chemin: 'evidence-2.1.1.0.1.2.0.0.0.0.0', texte: 'Ensemble,' }],
    },
    {
      chemin: 'evidence-2.1.1.0.1.2.1',
      type: 'texte',
      index: 4,
      feuilles: [
        {
          chemin: 'evidence-2.1.1.0.1.2.1.0.0',
          texte: 'SOS SMB accompagne les personnes et les communautés dans',
        },
      ],
    },
  ],
  'multimedia-1': [],
  'donate-0': [
    {
      chemin: 'donate-0.1.1.0.0.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'donate-0.1.1.0.0.0.0.0', texte: 'Notre mission' }],
    },
    {
      chemin: 'donate-0.1.1.0.0.1',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'donate-0.1.1.0.0.1.0.0.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention,',
        },
      ],
    },
  ],
  'donate-1': [
    {
      chemin: 'donate-1.1.1.0.0.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'donate-1.1.1.0.0.0.0.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions',
        },
      ],
    },
    {
      chemin: 'donate-1.1.1.0.1.0.0',
      type: 'action',
      index: 0,
      feuilles: [{ chemin: 'donate-1.1.1.0.1.0.0.0', texte: 'En savoir plus' }],
    },
  ],
  'donate-2': [
    {
      chemin: 'donate-2.1.1.0.0.0.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'donate-2.1.1.0.0.0.0.0', texte: 'Formation et ressources' }],
    },
    {
      chemin: 'donate-2.1.1.0.0.0.1',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'donate-2.1.1.0.0.0.1.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux',
        },
      ],
    },
  ],
  'donate-3': [
    {
      chemin: 'donate-3.1.1.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'donate-3.1.1.0.0.0.0.0',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne ',
        },
        { chemin: 'donate-3.1.1.0.0.0.0.1.0', texte: 'Découvrir' },
        { chemin: 'donate-3.1.1.0.0.0.0.2', texte: ' La santé mentale est un droit' },
      ],
    },
  ],
  'donate-4': [
    {
      chemin: 'donate-4.1.1.0.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'donate-4.1.1.0.0.0.0', texte: 'Formation et ressources' }],
    },
    {
      chemin: 'donate-4.1.1.0.1',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'donate-4.1.1.0.1.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons',
        },
      ],
    },
    {
      chemin: 'donate-4.1.1.0.3',
      type: 'titre',
      index: 1,
      feuilles: [{ chemin: 'donate-4.1.1.0.3.0.0', texte: 'Notre mission' }],
    },
    {
      chemin: 'donate-4.1.1.0.4',
      type: 'texte',
      index: 1,
      feuilles: [
        {
          chemin: 'donate-4.1.1.0.4.0.0',
          texte: 'Nos actions associent écoute, prévention, sensibilisation et formation. Nos ',
        },
        { chemin: 'donate-4.1.1.0.4.0.1.0', texte: 'Découvrir' },
        { chemin: 'donate-4.1.1.0.4.0.2', texte: ' Découvrez les ressources et' },
      ],
    },
    {
      chemin: 'donate-4.1.1.0.6',
      type: 'titre',
      index: 2,
      feuilles: [{ chemin: 'donate-4.1.1.0.6.0.0', texte: 'Agir ensemble' }],
    },
    {
      chemin: 'donate-4.1.1.0.7.0',
      type: 'texte',
      index: 2,
      feuilles: [{ chemin: 'donate-4.1.1.0.7.0.0.0.0', texte: 'Découvrir' }],
    },
    {
      chemin: 'donate-4.1.1.0.7.1',
      type: 'texte',
      index: 3,
      feuilles: [{ chemin: 'donate-4.1.1.0.7.1.0.0.0', texte: 'Nous contacter' }],
    },
    {
      chemin: 'donate-4.1.1.0.7.2',
      type: 'texte',
      index: 4,
      feuilles: [{ chemin: 'donate-4.1.1.0.7.2.0.0.0', texte: 'En savoir plus' }],
    },
    {
      chemin: 'donate-4.1.1.0.7.3',
      type: 'texte',
      index: 5,
      feuilles: [{ chemin: 'donate-4.1.1.0.7.3.0.0.0', texte: 'Découvrir' }],
    },
    {
      chemin: 'donate-4.1.1.0.7.4',
      type: 'texte',
      index: 6,
      feuilles: [{ chemin: 'donate-4.1.1.0.7.4.0.0.0', texte: 'Nous contacter' }],
    },
    {
      chemin: 'donate-4.1.1.0.9',
      type: 'titre',
      index: 3,
      feuilles: [{ chemin: 'donate-4.1.1.0.9.0.0', texte: 'Notre mission' }],
    },
    {
      chemin: 'donate-4.1.1.0.10',
      type: 'texte',
      index: 7,
      feuilles: [
        { chemin: 'donate-4.1.1.0.10.0.0', texte: 'Nos actions associent écoute, prévention,' },
        { chemin: 'donate-4.1.1.0.10.3.0', texte: 'La' },
        { chemin: 'donate-4.1.1.0.10.6.0', texte: 'Découvrez les ressources et les' },
        { chemin: 'donate-4.1.1.0.10.9.0', texte: 'Ensemble, nous favorisons des' },
      ],
    },
    {
      chemin: 'donate-4.1.1.0.12',
      type: 'titre',
      index: 4,
      feuilles: [{ chemin: 'donate-4.1.1.0.12.0.0', texte: 'Notre mission' }],
    },
    {
      chemin: 'donate-4.1.1.0.13',
      type: 'texte',
      index: 8,
      feuilles: [
        {
          chemin: 'donate-4.1.1.0.13.0.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute,',
        },
      ],
    },
    {
      chemin: 'donate-4.1.1.0.15',
      type: 'titre',
      index: 5,
      feuilles: [{ chemin: 'donate-4.1.1.0.15.0.0', texte: 'Prévention et sensibilisation' }],
    },
    {
      chemin: 'donate-4.1.1.0.16',
      type: 'texte',
      index: 9,
      feuilles: [
        { chemin: 'donate-4.1.1.0.16.0.0', texte: 'Découvrez les ressources et les ' },
        { chemin: 'donate-4.1.1.0.16.0.1.0', texte: 'En savoir plus' },
        { chemin: 'donate-4.1.1.0.16.0.2', texte: ' SOS SMB accompagne les' },
      ],
    },
    {
      chemin: 'donate-4.1.1.0.17',
      type: 'texte',
      index: 10,
      feuilles: [
        {
          chemin: 'donate-4.1.1.0.17.0.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et ',
        },
        { chemin: 'donate-4.1.1.0.17.0.1.0', texte: 'En savoir plus' },
        { chemin: 'donate-4.1.1.0.17.0.2', texte: 'Découvrez' },
      ],
    },
  ],
  'donate-6': [
    {
      chemin: 'donate-6.1.1.0.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'donate-6.1.1.0.0.0.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des ',
        },
        { chemin: 'donate-6.1.1.0.0.0.1.0', texte: 'En savoir plus' },
        {
          chemin: 'donate-6.1.1.0.0.0.2',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions',
        },
      ],
    },
    {
      chemin: 'donate-6.1.1.0.1',
      type: 'texte',
      index: 1,
      feuilles: [{ chemin: 'donate-6.1.1.0.1.0.0.0', texte: 'Nous contacter' }],
    },
  ],
  'contact-0': [
    {
      chemin: 'contact-0.1.1.0.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'contact-0.1.1.0.0.0.0', texte: 'Contact' }],
    },
  ],
  'contact-1': [],
  'contact-2': [
    {
      chemin: 'contact-2.1.1.0.0.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'contact-2.1.1.0.0.0.0.0', texte: 'Agir ensemble' }],
    },
    {
      chemin: 'contact-2.1.1.0.1.0.0.0',
      type: 'titre',
      index: 1,
      feuilles: [{ chemin: 'contact-2.1.1.0.1.0.0.0.0.0', texte: 'Notre mission' }],
    },
    {
      chemin: 'contact-2.1.1.0.1.0.1',
      type: 'texte',
      index: 0,
      feuilles: [
        { chemin: 'contact-2.1.1.0.1.0.1.0', texte: 'Nos actions associent écoute, prévention,' },
        { chemin: 'contact-2.1.1.0.1.0.1.2', texte: '\nLa santé' },
        { chemin: 'contact-2.1.1.0.1.0.1.4', texte: '\nDécouvrez les' },
      ],
    },
    {
      chemin: 'contact-2.1.1.0.1.0.2',
      type: 'texte',
      index: 1,
      feuilles: [{ chemin: 'contact-2.1.1.0.1.0.2.0', texte: 'Ensemble, nous favorisons' }],
    },
    {
      chemin: 'contact-2.1.1.0.1.1.0.0',
      type: 'titre',
      index: 2,
      feuilles: [{ chemin: 'contact-2.1.1.0.1.1.0.0.0.0', texte: 'Notre mission' }],
    },
    {
      chemin: 'contact-2.1.1.0.1.1.1',
      type: 'texte',
      index: 2,
      feuilles: [
        {
          chemin: 'contact-2.1.1.0.1.1.1.0',
          texte: 'Nos actions associent écoute, prévention, sensibilisation',
        },
        { chemin: 'contact-2.1.1.0.1.1.1.2', texte: '\nLa santé mentale est un' },
      ],
    },
    {
      chemin: 'contact-2.1.1.0.1.1.2',
      type: 'texte',
      index: 3,
      feuilles: [
        {
          chemin: 'contact-2.1.1.0.1.1.2.0',
          texte: 'Découvrez les ressources et les possibilités de',
        },
      ],
    },
    {
      chemin: 'contact-2.1.1.0.1.2.0.0',
      type: 'titre',
      index: 3,
      feuilles: [{ chemin: 'contact-2.1.1.0.1.2.0.0.0.0', texte: 'Agir ensemble' }],
    },
    {
      chemin: 'contact-2.1.1.0.1.2.1',
      type: 'texte',
      index: 4,
      feuilles: [
        { chemin: 'contact-2.1.1.0.1.2.1.0.0', texte: 'SOS SMB accompagne les personnes ' },
        { chemin: 'contact-2.1.1.0.1.2.1.1', texte: 'Nos actions' },
      ],
    },
    {
      chemin: 'contact-2.1.1.0.1.2.2',
      type: 'texte',
      index: 5,
      feuilles: [{ chemin: 'contact-2.1.1.0.1.2.2.0', texte: 'La santé mentale' }],
    },
    {
      chemin: 'contact-2.1.1.0.1.3.0.0',
      type: 'titre',
      index: 4,
      feuilles: [{ chemin: 'contact-2.1.1.0.1.3.0.0.0.0', texte: 'Formation et ressources' }],
    },
    {
      chemin: 'contact-2.1.1.0.1.3.1',
      type: 'texte',
      index: 6,
      feuilles: [
        { chemin: 'contact-2.1.1.0.1.3.1.0', texte: 'Ensemble, nous favorisons des échanges' },
        { chemin: 'contact-2.1.1.0.1.3.1.2', texte: '\nSOS SMB accompagne' },
      ],
    },
    {
      chemin: 'contact-2.1.1.0.1.3.2',
      type: 'texte',
      index: 7,
      feuilles: [{ chemin: 'contact-2.1.1.0.1.3.2.0', texte: 'Nos actions associent écoute,' }],
    },
  ],
  'strongminds-privacy-policy-0': [
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'strongminds-privacy-policy-0.1.1.0.0.0', texte: 'Confidentialité' }],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.1',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.1.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.2',
      type: 'texte',
      index: 1,
      feuilles: [{ chemin: 'strongminds-privacy-policy-0.1.1.0.2.0.0', texte: 'La santé' }],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.3',
      type: 'texte',
      index: 2,
      feuilles: [
        { chemin: 'strongminds-privacy-policy-0.1.1.0.3.0.0.0', texte: 'Découvrez les ressources' },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.4',
      type: 'texte',
      index: 3,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.4.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble,',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.5',
      type: 'texte',
      index: 4,
      feuilles: [
        { chemin: 'strongminds-privacy-policy-0.1.1.0.5.0.0.0', texte: 'SOS SMB accompagne' },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.6',
      type: 'texte',
      index: 5,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.6.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, ',
        },
        { chemin: 'strongminds-privacy-policy-0.1.1.0.6.1.0', texte: 'En savoir plus' },
        { chemin: 'strongminds-privacy-policy-0.1.1.0.6.2', texte: ' Découvrez ' },
        { chemin: 'strongminds-privacy-policy-0.1.1.0.6.3.0', texte: 'Nous contacter' },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.6.4',
          texte: 'SOS SMB accompagne les personnes et ',
        },
        { chemin: 'strongminds-privacy-policy-0.1.1.0.6.5.0', texte: 'Découvrir' },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.6.6',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est ',
        },
        { chemin: 'strongminds-privacy-policy-0.1.1.0.6.7.0', texte: 'En savoir plus' },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.6.8',
          texte: 'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun.',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.7',
      type: 'texte',
      index: 6,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.7.0',
          texte: 'SOS SMB accompagne les personnes et les ',
        },
        { chemin: 'strongminds-privacy-policy-0.1.1.0.7.1.0', texte: 'En savoir plus' },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.7.2',
          texte:
            ' La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.8',
      type: 'texte',
      index: 7,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.8.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association.',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.9',
      type: 'texte',
      index: 8,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.9.0',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.10',
      type: 'texte',
      index: 9,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.10.0.0',
          texte: 'SOS SMB accompagne les personnes',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.11',
      type: 'texte',
      index: 10,
      feuilles: [
        { chemin: 'strongminds-privacy-policy-0.1.1.0.11.0.0.0', texte: 'Nos actions associent' },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.11.2',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit ',
        },
        { chemin: 'strongminds-privacy-policy-0.1.1.0.11.3.0', texte: 'Découvrir' },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.11.4',
          texte: 'Ensemble, nous favorisons des échanges respectueux et accessibles à ',
        },
        { chemin: 'strongminds-privacy-policy-0.1.1.0.11.5.0', texte: 'En savoir plus' },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.12',
      type: 'texte',
      index: 11,
      feuilles: [
        { chemin: 'strongminds-privacy-policy-0.1.1.0.12.0.0.0', texte: 'Nos actions associent' },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.13',
      type: 'texte',
      index: 12,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.13.0',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.14.0',
      type: 'texte',
      index: 13,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.14.0.0',
          texte: 'Découvrez les ressources et les possibilités de',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.14.1',
      type: 'texte',
      index: 14,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.14.1.0',
          texte: 'Ensemble, nous favorisons des',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.14.2',
      type: 'texte',
      index: 15,
      feuilles: [
        { chemin: 'strongminds-privacy-policy-0.1.1.0.14.2.0', texte: 'SOS SMB accompagne' },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.14.3',
      type: 'texte',
      index: 16,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.14.3.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention,',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.14.4',
      type: 'texte',
      index: 17,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.14.4.0',
          texte: 'La santé mentale est un droit',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.14.5',
      type: 'texte',
      index: 18,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.14.5.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.14.6',
      type: 'texte',
      index: 19,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.14.6.0',
          texte: 'Ensemble, nous favorisons des échanges respectueux et accessibles à',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.14.7',
      type: 'texte',
      index: 20,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.14.7.0',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.14.8',
      type: 'texte',
      index: 21,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.14.8.0',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.15',
      type: 'texte',
      index: 22,
      feuilles: [
        { chemin: 'strongminds-privacy-policy-0.1.1.0.15.0.0', texte: 'La santé mentale' },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.15.1',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.16',
      type: 'texte',
      index: 23,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.16.0.0',
          texte: 'Ensemble, nous favorisons des',
        },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.16.1',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.17',
      type: 'texte',
      index: 24,
      feuilles: [
        { chemin: 'strongminds-privacy-policy-0.1.1.0.17.0.0', texte: 'Nos' },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.17.1',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.18',
      type: 'texte',
      index: 25,
      feuilles: [
        { chemin: 'strongminds-privacy-policy-0.1.1.0.18.0.0', texte: 'Découvrez les' },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.18.1',
          texte:
            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble,',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.19',
      type: 'texte',
      index: 26,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.19.0.0',
          texte: 'SOS SMB accompagne les personnes et',
        },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.19.1',
          texte:
            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention,',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.20',
      type: 'texte',
      index: 27,
      feuilles: [
        { chemin: 'strongminds-privacy-policy-0.1.1.0.20.0.0', texte: 'La santé' },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.20.1',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.21',
      type: 'texte',
      index: 28,
      feuilles: [
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.21.0.0',
          texte: 'Ensemble, nous favorisons des échanges',
        },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.21.1',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes',
        },
      ],
    },
    {
      chemin: 'strongminds-privacy-policy-0.1.1.0.22',
      type: 'texte',
      index: 29,
      feuilles: [
        { chemin: 'strongminds-privacy-policy-0.1.1.0.22.0.0', texte: 'Nos' },
        {
          chemin: 'strongminds-privacy-policy-0.1.1.0.22.1',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un',
        },
      ],
    },
  ],
  'carte-article': [
    {
      chemin: 'carte-article.1.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'carte-article.1.0.1.0', texte: '\n\t\t\tEn savoir plus\t\t' }],
    },
    { chemin: 'carte-article.1.0.1', type: 'lien-titre', index: 0, feuilles: [] },
    {
      chemin: 'carte-article.1.1.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'carte-article.1.1.0.0',
          texte:
            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite',
        },
      ],
    },
    {
      chemin: 'carte-article.2',
      type: 'action',
      index: 1,
      feuilles: [{ chemin: 'carte-article.2.0', texte: 'Nous contacter' }],
    },
  ],
  archive: [
    {
      chemin: 'archive.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'archive.0.0', texte: 'S’informer' }],
    },
  ],
  'carte-equipe': [
    {
      chemin: 'carte-equipe.1',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'carte-equipe.1.0.0', texte: 'Découvrir' }],
    },
    { chemin: 'carte-equipe.1.0', type: 'lien-titre', index: 0, feuilles: [] },
    {
      chemin: 'carte-equipe.2',
      type: 'titre',
      index: 1,
      feuilles: [{ chemin: 'carte-equipe.2.0', texte: 'Formation et ressources' }],
    },
  ],
  'carte-galerie': [
    {
      chemin: 'carte-galerie.0',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'carte-galerie.0.0', texte: 'Prévention et sensibilisation' }],
    },
    {
      chemin: 'carte-galerie.2.0',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'carte-galerie.2.0.0',
          texte:
            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités',
        },
      ],
    },
  ],
  'carte-carrousel': [
    { chemin: 'carte-carrousel.0', type: 'action', index: 0, feuilles: [] },
    {
      chemin: 'carte-carrousel.0.3',
      type: 'titre',
      index: 0,
      feuilles: [{ chemin: 'carte-carrousel.0.3.0', texte: 'Agir ensemble' }],
    },
    {
      chemin: 'carte-carrousel.1',
      type: 'texte',
      index: 0,
      feuilles: [
        {
          chemin: 'carte-carrousel.1.0',
          texte:
            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de',
        },
      ],
    },
    {
      chemin: 'carte-carrousel.2',
      type: 'action',
      index: 1,
      feuilles: [{ chemin: 'carte-carrousel.2.0', texte: 'Nous contacter' }],
    },
  ],
};

function preparer(contexte: Contexte): Etat {
  const etat: Etat = { textes: {}, liens: {}, masques: new Set() };
  for (const liaison of liaisons[contexte.contenu.modele] || []) {
    const { type, index, chemin, feuilles } = liaison;
    const action =
      contexte.contenu.actions?.[index] ||
      (type.startsWith('lien-')
        ? contexte.contenu.actions?.[0] || { vers: '/contact', libelle: '' }
        : undefined);
    const valeur =
      type === 'titre'
        ? contexte.contenu.titres?.[index]
        : type === 'texte'
          ? contexte.contenu.textes?.[index]
          : type === 'action'
            ? action?.libelle
            : undefined;
    if (['titre', 'texte', 'action'].includes(type) && !valeur) {
      etat.masques.add(chemin);
      continue;
    }
    if (action && ['action', 'lien-titre', 'lien-inline'].includes(type))
      etat.liens[chemin] = action.vers;
    if (!valeur || !feuilles.length) continue;
    const mots = valeur.split(/\s+/).filter(Boolean);
    const poids = feuilles.map((p) => p.texte.trim().length);
    const total = poids.reduce((a, b) => a + b, 0) || 1;
    let cumul = 0,
      dernier = 0;
    feuilles.forEach((p, i) => {
      cumul += poids[i];
      const fin =
        i === feuilles.length - 1 ? mots.length : Math.round((mots.length * cumul) / total);
      const texte = mots.slice(dernier, fin).join(' ');
      etat.textes[p.chemin] = texte
        ? (p.texte.match(/^\s*/)?.[0] || '') + texte + (p.texte.match(/\s*$/)?.[0] || '')
        : '';
      dernier = fin;
    });
  }
  return etat;
}

function proprietes(
  source: Record<string, string>,
  contexte: Contexte,
  etat: Etat,
  chemin: string,
  tag: string,
) {
  const attributs = attributsReact(source, contexte);
  if (contexte.secondaire && attributs.id === 'content-wrapper') delete attributs.id;
  if (etat.liens[chemin]) attributs.href = etat.liens[chemin];
  const classe = String(attributs.className || '');
  if (classe.split(' ').includes('strongminds-carousel'))
    attributs.className = classe + ' sos-carrousel-reference tw:flex tw:overflow-x-auto tw:snap-x';
  if (tag === 'button' && /slick-(prev|next)-custom/.test(classe)) {
    const sens = classe.includes('prev') ? -1 : 1;
    attributs.type = 'button';
    attributs['aria-label'] = sens < 0 ? 'Précédent' : 'Suivant';
    attributs.onClick = (event: { currentTarget: HTMLElement }) => {
      const piste = event.currentTarget
        .closest('.carousel-container')
        ?.querySelector('.sos-carrousel-reference');
      piste?.scrollBy({ left: (sens * piste.clientWidth) / 3, behavior: 'smooth' });
    };
  }
  return attributs;
}

const modeles: Record<string, (contexte: Contexte, etat: Etat) => ReactNode> = {
  'about-0': (contexte, etat) => {
    const TitrePrincipal = contexte.secondaire ? 'h2' : 'h1';
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-hero ',
            id: 'strongminds-hero-block_52f1f5fa599f95ebfbde61ec609819ba',
          },
          contexte,
          etat,
          'about-0',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'about-0.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'about-0.1', 'div')}>
          <style>
            {cssLocal(
              '\n    #strongminds-hero-block_52f1f5fa599f95ebfbde61ec609819ba {\n        background-image: url("__VISUEL__");\n        background-size: cover;\n        background-position: center center;\n    }\n\n    ',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-hero-block_52f1f5fa599f95ebfbde61ec609819ba',
                className:
                  'block-strongminds-hero text-left background-position-center-left height-fixed',
              },
              contexte,
              etat,
              'about-0.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium scroll-2' },
                contexte,
                etat,
                'about-0.1.1.0',
                'div',
              )}
            >
              <span
                {...proprietes(
                  { className: 'main-text' },
                  contexte,
                  etat,
                  'about-0.1.1.0.0',
                  'span',
                )}
              >
                {!etat.masques.has('about-0.1.1.0.0.0') && (
                  <TitrePrincipal {...proprietes({}, contexte, etat, 'about-0.1.1.0.0.0', 'h1')}>
                    <strong {...proprietes({}, contexte, etat, 'about-0.1.1.0.0.0.0', 'strong')}>
                      <span
                        {...proprietes(
                          { className: 'color-white font-size-70' },
                          contexte,
                          etat,
                          'about-0.1.1.0.0.0.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-0.1.1.0.0.0.0.0.0'] ?? 'Qui sommes-nous',
                        )}
                      </span>
                    </strong>
                  </TitrePrincipal>
                )}
                <section
                  {...proprietes(
                    { className: 'vc_section' },
                    contexte,
                    etat,
                    'about-0.1.1.0.0.1',
                    'section',
                  )}
                >
                  <div
                    {...proprietes(
                      {
                        className:
                          'vc_row wpb_row vc_row-fluid vc_custom_1567529359741 vc_row-has-fill',
                      },
                      contexte,
                      etat,
                      'about-0.1.1.0.0.1.0',
                      'div',
                    )}
                  >
                    <div
                      {...proprietes(
                        { className: 'wpb_column vc_column_container vc_col-sm-12' },
                        contexte,
                        etat,
                        'about-0.1.1.0.0.1.0.0',
                        'div',
                      )}
                    >
                      <div
                        {...proprietes(
                          { className: 'vc_column-inner' },
                          contexte,
                          etat,
                          'about-0.1.1.0.0.1.0.0.0',
                          'div',
                        )}
                      >
                        <div
                          {...proprietes(
                            { className: 'wpb_wrapper' },
                            contexte,
                            etat,
                            'about-0.1.1.0.0.1.0.0.0.0',
                            'div',
                          )}
                        >
                          <div
                            {...proprietes(
                              { className: 'wpb_text_column wpb_content_element ' },
                              contexte,
                              etat,
                              'about-0.1.1.0.0.1.0.0.0.0.0',
                              'div',
                            )}
                          >
                            <div
                              {...proprietes(
                                { className: 'wpb_wrapper' },
                                contexte,
                                etat,
                                'about-0.1.1.0.0.1.0.0.0.0.0.0',
                                'div',
                              )}
                            >
                              <div
                                {...proprietes(
                                  { className: 'mk-blockquote' },
                                  contexte,
                                  etat,
                                  'about-0.1.1.0.0.1.0.0.0.0.0.0.0',
                                  'div',
                                )}
                              >
                                {!etat.masques.has('about-0.1.1.0.0.1.0.0.0.0.0.0.0.0') && (
                                  <p
                                    {...proprietes(
                                      {},
                                      contexte,
                                      etat,
                                      'about-0.1.1.0.0.1.0.0.0.0.0.0.0.0',
                                      'p',
                                    )}
                                  >
                                    <strong
                                      {...proprietes(
                                        {},
                                        contexte,
                                        etat,
                                        'about-0.1.1.0.0.1.0.0.0.0.0.0.0.0.0',
                                        'strong',
                                      )}
                                    >
                                      <span
                                        {...proprietes(
                                          { className: 'color-white font-size-25' },
                                          contexte,
                                          etat,
                                          'about-0.1.1.0.0.1.0.0.0.0.0.0.0.0.0.0',
                                          'span',
                                        )}
                                      >
                                        {remplacerMarqueSite(
                                          etat.textes['about-0.1.1.0.0.1.0.0.0.0.0.0.0.0.0.0.0'] ??
                                            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute,',
                                        )}
                                      </span>
                                    </strong>
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </span>
            </div>
            <img
              {...proprietes(
                { decoding: 'async', className: 'right-flourish', alt: '', src: '@ornement-droit' },
                contexte,
                etat,
                'about-0.1.1.1',
                'img',
              )}
            />
            <div
              {...proprietes(
                { className: 'hero-gradient-wrap' },
                contexte,
                etat,
                'about-0.1.1.2',
                'div',
              )}
            ></div>
          </div>
        </div>
      </section>
    );
  },
  'about-1': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_d856e1e18c87227c1a2b7fef999e185a',
          },
          contexte,
          etat,
          'about-1',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'about-1.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'about-1.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_d856e1e18c87227c1a2b7fef999e185a {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_d856e1e18c87227c1a2b7fef999e185a',
                className: 'block-strongminds-single-column bg-white column-padding-small',
              },
              contexte,
              etat,
              'about-1.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small container-medium scroll-interval' },
                contexte,
                etat,
                'about-1.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('about-1.1.1.0.0') && (
                <h2 {...proprietes({}, contexte, etat, 'about-1.1.1.0.0', 'h2')}>
                  <span
                    {...proprietes(
                      { className: 'sm-heading' },
                      contexte,
                      etat,
                      'about-1.1.1.0.0.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['about-1.1.1.0.0.0.0'] ?? 'Prévention et sensibilisation ',
                    )}
                    <span
                      {...proprietes(
                        { className: 'text-underline' },
                        contexte,
                        etat,
                        'about-1.1.1.0.0.0.1',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['about-1.1.1.0.0.0.1.0'] ?? 'Formation et ressources',
                      )}
                    </span>
                  </span>
                </h2>
              )}
              {!etat.masques.has('about-1.1.1.0.1') && (
                <p {...proprietes({}, contexte, etat, 'about-1.1.1.0.1', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'font-glacial font-size-24' },
                      contexte,
                      etat,
                      'about-1.1.1.0.1.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['about-1.1.1.0.1.0.0'] ??
                        'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux',
                    )}
                  </span>
                </p>
              )}
              {!etat.masques.has('about-1.1.1.0.2') && (
                <p {...proprietes({}, contexte, etat, 'about-1.1.1.0.2', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'font-glacial font-size-24' },
                      contexte,
                      etat,
                      'about-1.1.1.0.2.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['about-1.1.1.0.2.0.0'] ??
                        'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de',
                    )}
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  },
  'about-2': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_c0193b548261c27d0d0665cb7a1e3902',
          },
          contexte,
          etat,
          'about-2',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'about-2.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'about-2.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_c0193b548261c27d0d0665cb7a1e3902 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_c0193b548261c27d0d0665cb7a1e3902',
                className: 'block-strongminds-single-column bg-light-blue column-padding-regular',
              },
              contexte,
              etat,
              'about-2.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small container-medium scroll-interval' },
                contexte,
                etat,
                'about-2.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('about-2.1.1.0.0') && (
                <h2 {...proprietes({}, contexte, etat, 'about-2.1.1.0.0', 'h2')}>
                  <span
                    {...proprietes(
                      { className: 'color-black sm-heading' },
                      contexte,
                      etat,
                      'about-2.1.1.0.0.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['about-2.1.1.0.0.0.0'] ?? 'Écoute et accompagnement ',
                    )}
                    <span
                      {...proprietes(
                        { className: 'text-underline' },
                        contexte,
                        etat,
                        'about-2.1.1.0.0.0.1',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['about-2.1.1.0.0.0.1.0'] ?? 'Prévention et sensibilisation',
                      )}
                    </span>
                  </span>
                </h2>
              )}
              <div
                {...proprietes(
                  { className: 'wpb_text_column wpb_content_element ' },
                  contexte,
                  etat,
                  'about-2.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'wpb_wrapper' },
                    contexte,
                    etat,
                    'about-2.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('about-2.1.1.0.1.0.0') && (
                    <p {...proprietes({}, contexte, etat, 'about-2.1.1.0.1.0.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-black font-glacial font-size-24' },
                          contexte,
                          etat,
                          'about-2.1.1.0.1.0.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-2.1.1.0.1.0.0.0.0'] ??
                            'Découvrez les ressources et les possibilités ',
                        )}
                        <span
                          {...proprietes({}, contexte, etat, 'about-2.1.1.0.1.0.0.0.1', 'span')}
                        >
                          {remplacerMarqueSite(
                            etat.textes['about-2.1.1.0.1.0.0.0.1.0'] ?? 'Nous contacter',
                          )}
                        </span>
                        {remplacerMarqueSite(
                          etat.textes['about-2.1.1.0.1.0.0.0.2'] ??
                            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('about-2.1.1.0.1.0.1') && (
                    <p {...proprietes({}, contexte, etat, 'about-2.1.1.0.1.0.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-black font-glacial font-size-24' },
                          contexte,
                          etat,
                          'about-2.1.1.0.1.0.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-2.1.1.0.1.0.1.0.0'] ??
                            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, ',
                        )}
                        <span
                          {...proprietes({}, contexte, etat, 'about-2.1.1.0.1.0.1.0.1', 'span')}
                        >
                          {remplacerMarqueSite(
                            etat.textes['about-2.1.1.0.1.0.1.0.1.0'] ?? 'Nous contacter',
                          )}
                        </span>
                        {remplacerMarqueSite(
                          etat.textes['about-2.1.1.0.1.0.1.0.2'] ??
                            ' Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('about-2.1.1.0.1.0.2') && (
                    <p {...proprietes({}, contexte, etat, 'about-2.1.1.0.1.0.2', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-black font-glacial font-size-24' },
                          contexte,
                          etat,
                          'about-2.1.1.0.1.0.2.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-2.1.1.0.1.0.2.0.0'] ??
                            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges ',
                        )}
                        <span
                          {...proprietes({}, contexte, etat, 'about-2.1.1.0.1.0.2.0.1', 'span')}
                        >
                          {remplacerMarqueSite(
                            etat.textes['about-2.1.1.0.1.0.2.0.1.0'] ?? 'Nous contacter',
                          )}
                        </span>
                        {remplacerMarqueSite(
                          etat.textes['about-2.1.1.0.1.0.2.0.2'] ??
                            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation.',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('about-2.1.1.0.1.0.3') && (
                    <p {...proprietes({}, contexte, etat, 'about-2.1.1.0.1.0.3', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-glacial font-size-24' },
                          contexte,
                          etat,
                          'about-2.1.1.0.1.0.3.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-2.1.1.0.1.0.3.0.0'] ??
                            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('about-2.1.1.0.1.0.4') && (
                    <p {...proprietes({}, contexte, etat, 'about-2.1.1.0.1.0.4', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-glacial font-size-24' },
                          contexte,
                          etat,
                          'about-2.1.1.0.1.0.4.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-2.1.1.0.1.0.4.0.0'] ??
                            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par',
                        )}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'about-3': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_91c9d4af42837bf84ea6ebeeec12264d',
          },
          contexte,
          etat,
          'about-3',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'about-3.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'about-3.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_91c9d4af42837bf84ea6ebeeec12264d {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_91c9d4af42837bf84ea6ebeeec12264d',
                className: 'block-strongminds-single-column bg-white column-padding-regular',
              },
              contexte,
              etat,
              'about-3.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small container-medium scroll-interval' },
                contexte,
                etat,
                'about-3.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('about-3.1.1.0.0') && (
                <h2 {...proprietes({}, contexte, etat, 'about-3.1.1.0.0', 'h2')}>
                  <span
                    {...proprietes(
                      { className: 'color-black sm-heading' },
                      contexte,
                      etat,
                      'about-3.1.1.0.0.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(etat.textes['about-3.1.1.0.0.0.0'] ?? 'Agir ensemble ')}
                    <span
                      {...proprietes(
                        { className: 'text-underline' },
                        contexte,
                        etat,
                        'about-3.1.1.0.0.0.1',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(etat.textes['about-3.1.1.0.0.0.1.0'] ?? 'Notre mission')}
                    </span>
                    {remplacerMarqueSite(etat.textes['about-3.1.1.0.0.0.2'] ?? ' Nos actions')}
                  </span>
                </h2>
              )}
              <div
                {...proprietes(
                  { className: 'wpb_text_column wpb_content_element ' },
                  contexte,
                  etat,
                  'about-3.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'wpb_wrapper' },
                    contexte,
                    etat,
                    'about-3.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('about-3.1.1.0.1.0.0') && (
                    <p
                      {...proprietes(
                        {
                          className: 'font-claude-response-body break-words whitespace-normal',
                          dir: 'ltr',
                        },
                        contexte,
                        etat,
                        'about-3.1.1.0.1.0.0',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-glacial font-size-24' },
                          contexte,
                          etat,
                          'about-3.1.1.0.1.0.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-3.1.1.0.1.0.0.0.0'] ??
                            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('about-3.1.1.0.1.0.1') && (
                    <p
                      {...proprietes(
                        {
                          className: 'font-claude-response-body break-words whitespace-normal',
                          dir: 'ltr',
                        },
                        contexte,
                        etat,
                        'about-3.1.1.0.1.0.1',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-glacial font-size-24' },
                          contexte,
                          etat,
                          'about-3.1.1.0.1.0.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-3.1.1.0.1.0.1.0.0'] ??
                            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('about-3.1.1.0.1.0.2') && (
                    <p
                      {...proprietes(
                        {
                          className: 'font-claude-response-body break-words whitespace-normal',
                          dir: 'ltr',
                        },
                        contexte,
                        etat,
                        'about-3.1.1.0.1.0.2',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-glacial font-size-24' },
                          contexte,
                          etat,
                          'about-3.1.1.0.1.0.2.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-3.1.1.0.1.0.2.0.0'] ??
                            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles',
                        )}
                      </span>
                    </p>
                  )}
                  <p
                    {...proprietes(
                      {
                        className: 'font-claude-response-body break-words whitespace-normal',
                        dir: 'ltr',
                      },
                      contexte,
                      etat,
                      'about-3.1.1.0.1.0.3',
                      'p',
                    )}
                  ></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'about-4': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_c25fb952dc6af7c3d5ccc04bdfc93e9b',
          },
          contexte,
          etat,
          'about-4',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'about-4.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'about-4.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_c25fb952dc6af7c3d5ccc04bdfc93e9b {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_c25fb952dc6af7c3d5ccc04bdfc93e9b',
                className: 'block-strongminds-single-column bg-light-blue column-padding-regular',
              },
              contexte,
              etat,
              'about-4.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small container-medium scroll-interval' },
                contexte,
                etat,
                'about-4.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('about-4.1.1.0.0') && (
                <h2 {...proprietes({}, contexte, etat, 'about-4.1.1.0.0', 'h2')}>
                  <span
                    {...proprietes(
                      { className: 'sm-heading' },
                      contexte,
                      etat,
                      'about-4.1.1.0.0.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(etat.textes['about-4.1.1.0.0.0.0'] ?? 'Notre mission ')}
                    <span
                      {...proprietes(
                        { className: 'text-underline' },
                        contexte,
                        etat,
                        'about-4.1.1.0.0.0.1',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['about-4.1.1.0.0.0.1.0'] ?? 'Écoute et accompagnement',
                      )}
                    </span>
                    {remplacerMarqueSite(etat.textes['about-4.1.1.0.0.0.2'] ?? ' La santé mentale')}
                  </span>
                </h2>
              )}
              <div
                {...proprietes(
                  { className: 'wpb_text_column wpb_content_element ' },
                  contexte,
                  etat,
                  'about-4.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'wpb_wrapper' },
                    contexte,
                    etat,
                    'about-4.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('about-4.1.1.0.1.0.0') && (
                    <p
                      {...proprietes(
                        {
                          className: 'font-claude-response-body break-words whitespace-normal',
                          dir: 'ltr',
                        },
                        contexte,
                        etat,
                        'about-4.1.1.0.1.0.0',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-glacial font-size-24' },
                          contexte,
                          etat,
                          'about-4.1.1.0.1.0.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-4.1.1.0.1.0.0.0.0'] ??
                            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources',
                        )}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'about-5': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-divided-columns ',
            id: 'strongminds-divided-columns-block_64137a299d4b306e2b50002f9eb18d2b',
          },
          contexte,
          etat,
          'about-5',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'about-5.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'about-5.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-divided-columns-block_64137a299d4b306e2b50002f9eb18d2b {\n\t\t\n\t\t\n\t\t\n\t}\n\n\t#strongminds-divided-columns-block_64137a299d4b306e2b50002f9eb18d2b.bg-white .divided-columns.carousel-yes:after {\n\t\tbackground-color: #fff;\n\t}\n\t#strongminds-divided-columns-block_64137a299d4b306e2b50002f9eb18d2b.bg-black .divided-columns.carousel-yes:after {\n\t\tbackground-color: #494F56;\n\t}\n\t#strongminds-divided-columns-block_64137a299d4b306e2b50002f9eb18d2b.bg-blue .divided-columns.carousel-yes:after {\n    background-color: #1E6184;\n\t}\n\t#strongminds-divided-columns-block_64137a299d4b306e2b50002f9eb18d2b.bg-light-blue .divided-columns.carousel-yes:after {\n\t\tbackground-color: #CDDEEA;\n\t}\n\t#strongminds-divided-columns-block_64137a299d4b306e2b50002f9eb18d2b.bg-dark-blue .divided-columns.carousel-yes:after {\n\t\tbackground-color: #003E5D;\n\t}\n\t#strongminds-divided-columns-block_64137a299d4b306e2b50002f9eb18d2b.bg-yellow .divided-columns.carousel-yes:after {\n\t\tbackground-color: #F4B438;\n\t}\n\t#strongminds-divided-columns-block_64137a299d4b306e2b50002f9eb18d2b.bg-green .divided-columns.carousel-yes:after {\n\t\tbackground-color: #236F77;\n\t}\n\n\n\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-divided-columns-block_64137a299d4b306e2b50002f9eb18d2b',
                className: 'block-strongminds-divided-columns bg-white divider-color-bg-yellow ',
              },
              contexte,
              etat,
              'about-5.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium scroll-interval' },
                contexte,
                etat,
                'about-5.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'content-above-columns' },
                  contexte,
                  etat,
                  'about-5.1.1.0.0',
                  'div',
                )}
              >
                {!etat.masques.has('about-5.1.1.0.0.0') && (
                  <h2 {...proprietes({}, contexte, etat, 'about-5.1.1.0.0.0', 'h2')}>
                    <span
                      {...proprietes(
                        { className: 'font-size-50 color-black sm-heading' },
                        contexte,
                        etat,
                        'about-5.1.1.0.0.0.0',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(etat.textes['about-5.1.1.0.0.0.0.0'] ?? 'Agir ensemble')}
                      <br {...proprietes({}, contexte, etat, 'about-5.1.1.0.0.0.0.1', 'br')} />
                      {remplacerMarqueSite(etat.textes['about-5.1.1.0.0.0.0.2'] ?? '\n')}
                      <span
                        {...proprietes(
                          { className: 'text-underline' },
                          contexte,
                          etat,
                          'about-5.1.1.0.0.0.0.3',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-5.1.1.0.0.0.0.3.0'] ?? 'Notre mission',
                        )}
                      </span>
                    </span>
                  </h2>
                )}
              </div>
              <div
                {...proprietes(
                  { className: 'divided-columns five-columns carousel-no ' },
                  contexte,
                  etat,
                  'about-5.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'about-5.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('about-5.1.1.0.1.0.0') && (
                    <p {...proprietes({}, contexte, etat, 'about-5.1.1.0.1.0.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-35 font-bebas color-black' },
                          contexte,
                          etat,
                          'about-5.1.1.0.1.0.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-5.1.1.0.1.0.0.0.0'] ?? 'Nos actions associent',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('about-5.1.1.0.1.0.1') && (
                    <p {...proprietes({}, contexte, etat, 'about-5.1.1.0.1.0.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-black' },
                          contexte,
                          etat,
                          'about-5.1.1.0.1.0.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-5.1.1.0.1.0.1.0.0'] ??
                            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour',
                        )}
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'about-5.1.1.0.1.1',
                    'div',
                  )}
                >
                  {!etat.masques.has('about-5.1.1.0.1.1.0') && (
                    <p {...proprietes({}, contexte, etat, 'about-5.1.1.0.1.1.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-35 font-bebas color-black' },
                          contexte,
                          etat,
                          'about-5.1.1.0.1.1.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-5.1.1.0.1.1.0.0.0'] ??
                            'Découvrez les ressources et les possibilités',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('about-5.1.1.0.1.1.1') && (
                    <p {...proprietes({}, contexte, etat, 'about-5.1.1.0.1.1.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-black' },
                          contexte,
                          etat,
                          'about-5.1.1.0.1.1.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-5.1.1.0.1.1.1.0.0'] ??
                            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles',
                        )}
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'about-5.1.1.0.1.2',
                    'div',
                  )}
                >
                  {!etat.masques.has('about-5.1.1.0.1.2.0') && (
                    <p {...proprietes({}, contexte, etat, 'about-5.1.1.0.1.2.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-35 font-bebas color-black' },
                          contexte,
                          etat,
                          'about-5.1.1.0.1.2.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-5.1.1.0.1.2.0.0.0'] ?? 'SOS SMB accompagne',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('about-5.1.1.0.1.2.1') && (
                    <p {...proprietes({}, contexte, etat, 'about-5.1.1.0.1.2.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-black' },
                          contexte,
                          etat,
                          'about-5.1.1.0.1.2.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-5.1.1.0.1.2.1.0.0'] ??
                            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention,',
                        )}
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'about-5.1.1.0.1.3',
                    'div',
                  )}
                >
                  {!etat.masques.has('about-5.1.1.0.1.3.0') && (
                    <p {...proprietes({}, contexte, etat, 'about-5.1.1.0.1.3.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-35 font-bebas color-black' },
                          contexte,
                          etat,
                          'about-5.1.1.0.1.3.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-5.1.1.0.1.3.0.0.0'] ?? 'La santé mentale est un',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('about-5.1.1.0.1.3.1') && (
                    <p {...proprietes({}, contexte, etat, 'about-5.1.1.0.1.3.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-black' },
                          contexte,
                          etat,
                          'about-5.1.1.0.1.3.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-5.1.1.0.1.3.1.0.0'] ??
                            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association.',
                        )}
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'about-5.1.1.0.1.4',
                    'div',
                  )}
                >
                  {!etat.masques.has('about-5.1.1.0.1.4.0') && (
                    <p {...proprietes({}, contexte, etat, 'about-5.1.1.0.1.4.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-35 font-bebas color-black' },
                          contexte,
                          etat,
                          'about-5.1.1.0.1.4.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-5.1.1.0.1.4.0.0.0'] ?? 'Ensemble, nous favorisons',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('about-5.1.1.0.1.4.1') && (
                    <p {...proprietes({}, contexte, etat, 'about-5.1.1.0.1.4.1', 'p')}>
                      <span
                        {...proprietes(
                          {
                            className:
                              'OYPEnA font-feature-liga-off font-feature-clig-off font-feature-calt-off text-decoration-none text-strikethrough-none',
                          },
                          contexte,
                          etat,
                          'about-5.1.1.0.1.4.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['about-5.1.1.0.1.4.1.0.0'] ??
                            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être.',
                        )}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'about-6': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-two-column ',
            id: 'strongminds-two-column-block_94119524df5a9046870d556196ba2950',
          },
          contexte,
          etat,
          'about-6',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'about-6.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'about-6.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-two-column-block_94119524df5a9046870d556196ba2950 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-two-column-block_94119524df5a9046870d556196ba2950',
                className: 'cf block-strongminds-two-column text-and-button    ',
              },
              contexte,
              etat,
              'about-6.1.1',
              'div',
            )}
          >
            <div
              {...proprietes({ className: 'container ' }, contexte, etat, 'about-6.1.1.0', 'div')}
            >
              <div
                {...proprietes(
                  { className: 'left-column  scroll-interval' },
                  contexte,
                  etat,
                  'about-6.1.1.0.0',
                  'div',
                )}
              >
                <span
                  {...proprietes(
                    { className: 'left-column-content ' },
                    contexte,
                    etat,
                    'about-6.1.1.0.0.0',
                    'span',
                  )}
                >
                  {!etat.masques.has('about-6.1.1.0.0.0.0') && (
                    <p {...proprietes({}, contexte, etat, 'about-6.1.1.0.0.0.0', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['about-6.1.1.0.0.0.0.0'] ??
                          'Nos actions associent écoute, prévention, sensibilisation et formation. Nos',
                      )}
                    </p>
                  )}
                </span>
              </div>
              <div
                {...proprietes(
                  { className: 'right-column  scroll-interval' },
                  contexte,
                  etat,
                  'about-6.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'right-column-content' },
                    contexte,
                    etat,
                    'about-6.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('about-6.1.1.0.1.0.0') && (
                    <a
                      {...proprietes(
                        { className: 'button button-green' },
                        contexte,
                        etat,
                        'about-6.1.1.0.1.0.0',
                        'a',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['about-6.1.1.0.1.0.0.0'] ?? 'Nous contacter',
                      )}
                    </a>
                  )}
                  {contexte.slots?.['temoignages'] ?? null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'who-we-are-1': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-team ',
            id: 'strongminds-team-block_a84227111712f3ccbdaf535187e1e427',
          },
          contexte,
          etat,
          'who-we-are-1',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'who-we-are-1.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'who-we-are-1.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-team-block_a84227111712f3ccbdaf535187e1e427 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-team-block_a84227111712f3ccbdaf535187e1e427',
                className: 'block-strongminds-team',
              },
              contexte,
              etat,
              'who-we-are-1.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium' },
                contexte,
                etat,
                'who-we-are-1.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('who-we-are-1.1.1.0.0') && (
                <h2 {...proprietes({}, contexte, etat, 'who-we-are-1.1.1.0.0', 'h2')}>
                  {remplacerMarqueSite(
                    etat.textes['who-we-are-1.1.1.0.0.0'] ?? 'Écoute et accompagnement',
                  )}
                </h2>
              )}
              <div
                {...proprietes(
                  { className: 'team-category leadership-category cf' },
                  contexte,
                  etat,
                  'who-we-are-1.1.1.0.1',
                  'div',
                )}
              >
                {contexte.slots?.['equipe'] ?? null}
              </div>
              {!etat.masques.has('who-we-are-1.1.1.0.2') && (
                <h2 {...proprietes({}, contexte, etat, 'who-we-are-1.1.1.0.2', 'h2')}>
                  {remplacerMarqueSite(
                    etat.textes['who-we-are-1.1.1.0.2.0'] ?? 'Prévention et sensibilisation',
                  )}
                </h2>
              )}
              {!etat.masques.has('who-we-are-1.1.1.0.3') && (
                <h2 {...proprietes({}, contexte, etat, 'who-we-are-1.1.1.0.3', 'h2')}>
                  {remplacerMarqueSite(
                    etat.textes['who-we-are-1.1.1.0.3.0'] ?? 'Prévention et sensibilisation',
                  )}
                </h2>
              )}
              {!etat.masques.has('who-we-are-1.1.1.0.4') && (
                <h2 {...proprietes({}, contexte, etat, 'who-we-are-1.1.1.0.4', 'h2')}>
                  {remplacerMarqueSite(
                    etat.textes['who-we-are-1.1.1.0.4.0'] ?? 'Écoute et accompagnement',
                  )}
                </h2>
              )}
              {!etat.masques.has('who-we-are-1.1.1.0.5') && (
                <h2 {...proprietes({}, contexte, etat, 'who-we-are-1.1.1.0.5', 'h2')}>
                  {remplacerMarqueSite(
                    etat.textes['who-we-are-1.1.1.0.5.0'] ?? 'Prévention et sensibilisation',
                  )}
                </h2>
              )}
              {!etat.masques.has('who-we-are-1.1.1.0.6') && (
                <h2 {...proprietes({}, contexte, etat, 'who-we-are-1.1.1.0.6', 'h2')}>
                  {remplacerMarqueSite(etat.textes['who-we-are-1.1.1.0.6.0'] ?? 'Notre mission')}
                </h2>
              )}
              {!etat.masques.has('who-we-are-1.1.1.0.7') && (
                <h2 {...proprietes({}, contexte, etat, 'who-we-are-1.1.1.0.7', 'h2')}>
                  {remplacerMarqueSite(etat.textes['who-we-are-1.1.1.0.7.0'] ?? 'Agir ensemble')}
                </h2>
              )}
              {!etat.masques.has('who-we-are-1.1.1.0.8') && (
                <h2 {...proprietes({}, contexte, etat, 'who-we-are-1.1.1.0.8', 'h2')}>
                  {remplacerMarqueSite(
                    etat.textes['who-we-are-1.1.1.0.8.0'] ?? 'Écoute et accompagnement',
                  )}
                </h2>
              )}
              {!etat.masques.has('who-we-are-1.1.1.0.9') && (
                <h2 {...proprietes({}, contexte, etat, 'who-we-are-1.1.1.0.9', 'h2')}>
                  {remplacerMarqueSite(
                    etat.textes['who-we-are-1.1.1.0.9.0'] ?? 'Formation et ressources',
                  )}
                </h2>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  },
  'depression-treatment-0': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-hero ',
            id: 'strongminds-hero-block_f499861b2ac5dfa69124709d7015f918',
          },
          contexte,
          etat,
          'depression-treatment-0',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'depression-treatment-0.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'depression-treatment-0.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n    #strongminds-hero-block_f499861b2ac5dfa69124709d7015f918 {\n        background-image: url("__VISUEL__");\n        background-size: cover;\n        background-position: center center;\n    }\n\n    ',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-hero-block_f499861b2ac5dfa69124709d7015f918',
                className:
                  'block-strongminds-hero text-left background-position-center height-fixed',
              },
              contexte,
              etat,
              'depression-treatment-0.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium scroll-2' },
                contexte,
                etat,
                'depression-treatment-0.1.1.0',
                'div',
              )}
            >
              <span
                {...proprietes(
                  { className: 'main-text' },
                  contexte,
                  etat,
                  'depression-treatment-0.1.1.0.0',
                  'span',
                )}
              >
                {!etat.masques.has('depression-treatment-0.1.1.0.0.0') && (
                  <h2 {...proprietes({}, contexte, etat, 'depression-treatment-0.1.1.0.0.0', 'h2')}>
                    <span
                      {...proprietes(
                        { className: 'color-white font-size-70' },
                        contexte,
                        etat,
                        'depression-treatment-0.1.1.0.0.0.0',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['depression-treatment-0.1.1.0.0.0.0.0'] ?? 'Notre mission',
                      )}
                    </span>
                  </h2>
                )}
                {!etat.masques.has('depression-treatment-0.1.1.0.0.1') && (
                  <p {...proprietes({}, contexte, etat, 'depression-treatment-0.1.1.0.0.1', 'p')}>
                    <span
                      {...proprietes(
                        { className: 'color-white font-size-25' },
                        contexte,
                        etat,
                        'depression-treatment-0.1.1.0.0.1.0',
                        'span',
                      )}
                    >
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'depression-treatment-0.1.1.0.0.1.0.0',
                          'strong',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['depression-treatment-0.1.1.0.0.1.0.0.0'] ??
                            'Nos actions associent écoute, prévention, sensibilisation et',
                        )}
                      </strong>
                    </span>
                  </p>
                )}
              </span>
            </div>
            <img
              {...proprietes(
                { decoding: 'async', className: 'right-flourish', alt: '', src: '@ornement-droit' },
                contexte,
                etat,
                'depression-treatment-0.1.1.1',
                'img',
              )}
            />
            <div
              {...proprietes(
                { className: 'hero-gradient-wrap' },
                contexte,
                etat,
                'depression-treatment-0.1.1.2',
                'div',
              )}
            ></div>
          </div>
        </div>
      </section>
    );
  },
  'depression-treatment-1': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-two-column ',
            id: 'strongminds-two-column-block_f838f981ba9132cb6195b6364c65785c',
          },
          contexte,
          etat,
          'depression-treatment-1',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'depression-treatment-1.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'depression-treatment-1.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-two-column-block_f838f981ba9132cb6195b6364c65785c {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-two-column-block_f838f981ba9132cb6195b6364c65785c',
                className: 'cf block-strongminds-two-column two-columns-text    ',
              },
              contexte,
              etat,
              'depression-treatment-1.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium' },
                contexte,
                etat,
                'depression-treatment-1.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'left-column  scroll-interval' },
                  contexte,
                  etat,
                  'depression-treatment-1.1.1.0.0',
                  'div',
                )}
              >
                <span
                  {...proprietes(
                    { className: 'left-column-content ' },
                    contexte,
                    etat,
                    'depression-treatment-1.1.1.0.0.0',
                    'span',
                  )}
                >
                  {!etat.masques.has('depression-treatment-1.1.1.0.0.0.0') && (
                    <p
                      {...proprietes({}, contexte, etat, 'depression-treatment-1.1.1.0.0.0.0', 'p')}
                    >
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'depression-treatment-1.1.1.0.0.0.0.0',
                          'strong',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-25' },
                            contexte,
                            etat,
                            'depression-treatment-1.1.1.0.0.0.0.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['depression-treatment-1.1.1.0.0.0.0.0.0.0'] ?? 'La',
                          )}
                        </span>
                      </strong>
                    </p>
                  )}
                  {!etat.masques.has('depression-treatment-1.1.1.0.0.0.1') && (
                    <p
                      {...proprietes({}, contexte, etat, 'depression-treatment-1.1.1.0.0.0.1', 'p')}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-70 color-blue' },
                          contexte,
                          etat,
                          'depression-treatment-1.1.1.0.0.0.1.0',
                          'span',
                        )}
                      >
                        <strong
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'depression-treatment-1.1.1.0.0.0.1.0.0',
                            'strong',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['depression-treatment-1.1.1.0.0.0.1.0.0.0'] ??
                              'Découvrez les',
                          )}
                          <span
                            {...proprietes(
                              { className: 'text-underline' },
                              contexte,
                              etat,
                              'depression-treatment-1.1.1.0.0.0.1.0.0.1',
                              'span',
                            )}
                          >
                            {remplacerMarqueSite(
                              etat.textes['depression-treatment-1.1.1.0.0.0.1.0.0.1.0'] ??
                                'Ensemble, ',
                            )}
                          </span>
                          {remplacerMarqueSite(
                            etat.textes['depression-treatment-1.1.1.0.0.0.1.0.0.2'] ?? ' SOS SMB ',
                          )}
                          <span
                            {...proprietes(
                              { style: 'text-wrap-mode: nowrap;' },
                              contexte,
                              etat,
                              'depression-treatment-1.1.1.0.0.0.1.0.0.3',
                              'span',
                            )}
                          >
                            {remplacerMarqueSite(
                              etat.textes['depression-treatment-1.1.1.0.0.0.1.0.0.3.0'] ?? 'Nos',
                            )}
                            <br
                              {...proprietes(
                                {},
                                contexte,
                                etat,
                                'depression-treatment-1.1.1.0.0.0.1.0.0.3.1',
                                'br',
                              )}
                            />
                            {remplacerMarqueSite(
                              etat.textes['depression-treatment-1.1.1.0.0.0.1.0.0.3.2'] ?? '\n',
                            )}
                          </span>
                        </strong>
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('depression-treatment-1.1.1.0.0.0.2') && (
                    <p
                      {...proprietes({}, contexte, etat, 'depression-treatment-1.1.1.0.0.0.2', 'p')}
                    >
                      <span
                        {...proprietes(
                          { className: 'color-black', style: 'font-weight: 400;' },
                          contexte,
                          etat,
                          'depression-treatment-1.1.1.0.0.0.2.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['depression-treatment-1.1.1.0.0.0.2.0.0'] ??
                            'La santé mentale est un droit pour',
                        )}
                        <br
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'depression-treatment-1.1.1.0.0.0.2.0.1',
                            'br',
                          )}
                        />
                        {remplacerMarqueSite(
                          etat.textes['depression-treatment-1.1.1.0.0.0.2.0.2'] ??
                            '\nDécouvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités ',
                        )}
                      </span>
                    </p>
                  )}
                </span>
              </div>
              <div
                {...proprietes(
                  { className: 'right-column  ' },
                  contexte,
                  etat,
                  'depression-treatment-1.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'right-column-content' },
                    contexte,
                    etat,
                    'depression-treatment-1.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('depression-treatment-1.1.1.0.1.0.0') && (
                    <p
                      {...proprietes({}, contexte, etat, 'depression-treatment-1.1.1.0.1.0.0', 'p')}
                    >
                      <span
                        {...proprietes(
                          { className: 'color-black', style: 'font-weight: 400;' },
                          contexte,
                          etat,
                          'depression-treatment-1.1.1.0.1.0.0.0',
                          'span',
                        )}
                      >
                        <strong
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'depression-treatment-1.1.1.0.1.0.0.0.0',
                            'strong',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['depression-treatment-1.1.1.0.1.0.0.0.0.0'] ??
                              'Ensemble, nous favorisons',
                          )}
                        </strong>
                        {remplacerMarqueSite(
                          etat.textes['depression-treatment-1.1.1.0.1.0.0.0.1'] ??
                            ' SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans ',
                        )}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'depression-treatment-2': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_293cc52820699ac97ce775120e80558e',
          },
          contexte,
          etat,
          'depression-treatment-2',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'depression-treatment-2.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'depression-treatment-2.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_293cc52820699ac97ce775120e80558e {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_293cc52820699ac97ce775120e80558e',
                className: 'block-strongminds-single-column bg-blue column-padding-regular',
              },
              contexte,
              etat,
              'depression-treatment-2.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small container-small scroll-interval' },
                contexte,
                etat,
                'depression-treatment-2.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('depression-treatment-2.1.1.0.0') && (
                <h2
                  {...proprietes(
                    { style: 'text-align: center' },
                    contexte,
                    etat,
                    'depression-treatment-2.1.1.0.0',
                    'h2',
                  )}
                >
                  <span
                    {...proprietes(
                      { className: 'color-white font-size-50' },
                      contexte,
                      etat,
                      'depression-treatment-2.1.1.0.0.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['depression-treatment-2.1.1.0.0.0.0'] ??
                        'Écoute et accompagnement',
                    )}
                  </span>
                </h2>
              )}
              {!etat.masques.has('depression-treatment-2.1.1.0.1') && (
                <p
                  {...proprietes(
                    { style: 'text-align: left' },
                    contexte,
                    etat,
                    'depression-treatment-2.1.1.0.1',
                    'p',
                  )}
                >
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'depression-treatment-2.1.1.0.1.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['depression-treatment-2.1.1.0.1.0.0'] ??
                        'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale',
                    )}
                  </span>
                </p>
              )}
              {!etat.masques.has('depression-treatment-2.1.1.0.2') && (
                <p {...proprietes({}, contexte, etat, 'depression-treatment-2.1.1.0.2', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'depression-treatment-2.1.1.0.2.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['depression-treatment-2.1.1.0.2.0.0'] ??
                        'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. ',
                    )}
                  </span>
                </p>
              )}
              {!etat.masques.has('depression-treatment-2.1.1.0.3') && (
                <p {...proprietes({}, contexte, etat, 'depression-treatment-2.1.1.0.3', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'depression-treatment-2.1.1.0.3.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['depression-treatment-2.1.1.0.3.0.0'] ??
                        'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des',
                    )}
                    <br
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'depression-treatment-2.1.1.0.3.0.1',
                        'br',
                      )}
                    />
                    {remplacerMarqueSite(etat.textes['depression-treatment-2.1.1.0.3.0.2'] ?? '\n')}
                  </span>
                  <br
                    {...proprietes({}, contexte, etat, 'depression-treatment-2.1.1.0.3.1', 'br')}
                  />
                  {remplacerMarqueSite(etat.textes['depression-treatment-2.1.1.0.3.2'] ?? '\n')}
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'depression-treatment-2.1.1.0.3.3',
                      'span',
                    )}
                  >
                    <span
                      {...proprietes(
                        { style: 'font-weight: 400' },
                        contexte,
                        etat,
                        'depression-treatment-2.1.1.0.3.3.0',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['depression-treatment-2.1.1.0.3.3.0.0'] ??
                          'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et',
                      )}
                    </span>
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  },
  'depression-treatment-3': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-two-column ',
            id: 'strongminds-two-column-block_44a2342ac436c35c132501109e1fd31c',
          },
          contexte,
          etat,
          'depression-treatment-3',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'depression-treatment-3.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'depression-treatment-3.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-two-column-block_44a2342ac436c35c132501109e1fd31c {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-two-column-block_44a2342ac436c35c132501109e1fd31c',
                className: 'cf block-strongminds-two-column text-and-button    ',
              },
              contexte,
              etat,
              'depression-treatment-3.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container ' },
                contexte,
                etat,
                'depression-treatment-3.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'left-column  scroll-interval' },
                  contexte,
                  etat,
                  'depression-treatment-3.1.1.0.0',
                  'div',
                )}
              >
                <span
                  {...proprietes(
                    { className: 'left-column-content ' },
                    contexte,
                    etat,
                    'depression-treatment-3.1.1.0.0.0',
                    'span',
                  )}
                >
                  {!etat.masques.has('depression-treatment-3.1.1.0.0.0.0') && (
                    <p
                      {...proprietes({}, contexte, etat, 'depression-treatment-3.1.1.0.0.0.0', 'p')}
                    >
                      {remplacerMarqueSite(
                        etat.textes['depression-treatment-3.1.1.0.0.0.0.0'] ??
                          'Nos actions associent écoute, prévention, sensibilisation et formation. Nos',
                      )}
                    </p>
                  )}
                </span>
              </div>
              <div
                {...proprietes(
                  { className: 'right-column  scroll-interval' },
                  contexte,
                  etat,
                  'depression-treatment-3.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'right-column-content' },
                    contexte,
                    etat,
                    'depression-treatment-3.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('depression-treatment-3.1.1.0.1.0.0') && (
                    <a
                      {...proprietes(
                        { className: 'button button-green' },
                        contexte,
                        etat,
                        'depression-treatment-3.1.1.0.1.0.0',
                        'a',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['depression-treatment-3.1.1.0.1.0.0.0'] ?? 'Découvrir',
                      )}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'depression-treatment-4': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-hero ',
            id: 'strongminds-hero-block_a722e186403f81c92da97f024892d25a',
          },
          contexte,
          etat,
          'depression-treatment-4',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'depression-treatment-4.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'depression-treatment-4.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n    #strongminds-hero-block_a722e186403f81c92da97f024892d25a {\n        background-image: url("__VISUEL__");\n        background-size: cover;\n        background-position: center center;\n    }\n\n    ',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-hero-block_a722e186403f81c92da97f024892d25a',
                className: 'block-strongminds-hero text-left background-position- ',
              },
              contexte,
              etat,
              'depression-treatment-4.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium scroll-2' },
                contexte,
                etat,
                'depression-treatment-4.1.1.0',
                'div',
              )}
            >
              <span
                {...proprietes(
                  { className: 'main-text' },
                  contexte,
                  etat,
                  'depression-treatment-4.1.1.0.0',
                  'span',
                )}
              >
                {!etat.masques.has('depression-treatment-4.1.1.0.0.0') && (
                  <h2 {...proprietes({}, contexte, etat, 'depression-treatment-4.1.1.0.0.0', 'h2')}>
                    <span
                      {...proprietes(
                        { className: 'color-white font-size-70' },
                        contexte,
                        etat,
                        'depression-treatment-4.1.1.0.0.0.0',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['depression-treatment-4.1.1.0.0.0.0.0'] ??
                          'Formation et ressources',
                      )}
                    </span>
                  </h2>
                )}
              </span>
            </div>
            <img
              {...proprietes(
                { decoding: 'async', className: 'left-flourish', alt: '', src: '@ornement-gauche' },
                contexte,
                etat,
                'depression-treatment-4.1.1.1',
                'img',
              )}
            />
            <div
              {...proprietes(
                { className: 'hero-gradient-wrap' },
                contexte,
                etat,
                'depression-treatment-4.1.1.2',
                'div',
              )}
            ></div>
          </div>
        </div>
      </section>
    );
  },
  'depression-treatment-5': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_fac25348eecb45817a64f7a22173e33b',
          },
          contexte,
          etat,
          'depression-treatment-5',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'depression-treatment-5.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'depression-treatment-5.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_fac25348eecb45817a64f7a22173e33b {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_fac25348eecb45817a64f7a22173e33b',
                className: 'block-strongminds-single-column bg-blue column-padding-regular',
              },
              contexte,
              etat,
              'depression-treatment-5.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small container-small scroll-interval' },
                contexte,
                etat,
                'depression-treatment-5.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('depression-treatment-5.1.1.0.0') && (
                <h2
                  {...proprietes(
                    { style: 'text-align: center' },
                    contexte,
                    etat,
                    'depression-treatment-5.1.1.0.0',
                    'h2',
                  )}
                >
                  <span
                    {...proprietes(
                      { className: 'color-white font-size-50' },
                      contexte,
                      etat,
                      'depression-treatment-5.1.1.0.0.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['depression-treatment-5.1.1.0.0.0.0'] ?? 'Agir ensemble',
                    )}
                  </span>
                </h2>
              )}
              {!etat.masques.has('depression-treatment-5.1.1.0.1') && (
                <p {...proprietes({}, contexte, etat, 'depression-treatment-5.1.1.0.1', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'depression-treatment-5.1.1.0.1.0',
                      'span',
                    )}
                  >
                    <span
                      {...proprietes(
                        { style: 'font-weight: 400' },
                        contexte,
                        etat,
                        'depression-treatment-5.1.1.0.1.0.0',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['depression-treatment-5.1.1.0.1.0.0.0'] ??
                          'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être.',
                      )}
                    </span>
                    <span
                      {...proprietes(
                        { style: 'font-weight: 400' },
                        contexte,
                        etat,
                        'depression-treatment-5.1.1.0.1.0.1',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['depression-treatment-5.1.1.0.1.0.1.0'] ??
                          'Nos actions associent',
                      )}
                    </span>
                    <span
                      {...proprietes(
                        { style: 'font-weight: 400' },
                        contexte,
                        etat,
                        'depression-treatment-5.1.1.0.1.0.2',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['depression-treatment-5.1.1.0.1.0.2.0'] ??
                          'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La',
                      )}
                    </span>
                  </span>
                </p>
              )}
              {!etat.masques.has('depression-treatment-5.1.1.0.2') && (
                <p {...proprietes({}, contexte, etat, 'depression-treatment-5.1.1.0.2', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'color-white', style: 'font-weight: 400' },
                      contexte,
                      etat,
                      'depression-treatment-5.1.1.0.2.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['depression-treatment-5.1.1.0.2.0.0'] ??
                        'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées ',
                    )}
                  </span>
                </p>
              )}
              {!etat.masques.has('depression-treatment-5.1.1.0.3') && (
                <p {...proprietes({}, contexte, etat, 'depression-treatment-5.1.1.0.3', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'color-white', style: 'font-weight: 400' },
                      contexte,
                      etat,
                      'depression-treatment-5.1.1.0.3.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['depression-treatment-5.1.1.0.3.0.0'] ??
                        'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles ',
                    )}
                  </span>
                </p>
              )}
              {!etat.masques.has('depression-treatment-5.1.1.0.4') && (
                <p {...proprietes({}, contexte, etat, 'depression-treatment-5.1.1.0.4', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'color-white', style: 'font-weight: 400' },
                      contexte,
                      etat,
                      'depression-treatment-5.1.1.0.4.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['depression-treatment-5.1.1.0.4.0.0'] ??
                        'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne ',
                    )}
                  </span>
                </p>
              )}
              <p {...proprietes({}, contexte, etat, 'depression-treatment-5.1.1.0.5', 'p')}></p>
              <p
                {...proprietes(
                  { style: 'text-align: center' },
                  contexte,
                  etat,
                  'depression-treatment-5.1.1.0.6',
                  'p',
                )}
              >
                {!etat.masques.has('depression-treatment-5.1.1.0.6.0') && (
                  <a
                    {...proprietes(
                      { className: 'button' },
                      contexte,
                      etat,
                      'depression-treatment-5.1.1.0.6.0',
                      'a',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['depression-treatment-5.1.1.0.6.0.0'] ?? 'Découvrir',
                    )}
                  </a>
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'depression-treatment-6': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-video-block ',
            id: 'strongminds-video-block-block_f683503c3d02da6c06ee9211f2743029',
          },
          contexte,
          etat,
          'depression-treatment-6',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'depression-treatment-6.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'depression-treatment-6.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-video-block-block_f683503c3d02da6c06ee9211f2743029 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-video-block-block_f683503c3d02da6c06ee9211f2743029',
                className: 'block-strongminds-video-block',
              },
              contexte,
              etat,
              'depression-treatment-6.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'video-top' },
                contexte,
                etat,
                'depression-treatment-6.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'container' },
                  contexte,
                  etat,
                  'depression-treatment-6.1.1.0.0',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'video-top-wrap scroll-interval' },
                    contexte,
                    etat,
                    'depression-treatment-6.1.1.0.0.0',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      { className: 'video-left-text' },
                      contexte,
                      etat,
                      'depression-treatment-6.1.1.0.0.0.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('depression-treatment-6.1.1.0.0.0.0.0') && (
                      <p
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'depression-treatment-6.1.1.0.0.0.0.0',
                          'p',
                        )}
                      >
                        <strong
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'depression-treatment-6.1.1.0.0.0.0.0.0',
                            'strong',
                          )}
                        >
                          <span
                            {...proprietes(
                              { className: 'font-size-25' },
                              contexte,
                              etat,
                              'depression-treatment-6.1.1.0.0.0.0.0.0.0',
                              'span',
                            )}
                          >
                            {remplacerMarqueSite(
                              etat.textes['depression-treatment-6.1.1.0.0.0.0.0.0.0.0'] ??
                                'La santé mentale est un droit',
                            )}
                          </span>
                        </strong>
                      </p>
                    )}
                    {!etat.masques.has('depression-treatment-6.1.1.0.0.0.0.1') && (
                      <h2
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'depression-treatment-6.1.1.0.0.0.0.1',
                          'h2',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'color-blue' },
                            contexte,
                            etat,
                            'depression-treatment-6.1.1.0.0.0.0.1.0',
                            'span',
                          )}
                        >
                          <strong
                            {...proprietes(
                              {},
                              contexte,
                              etat,
                              'depression-treatment-6.1.1.0.0.0.0.1.0.0',
                              'strong',
                            )}
                          >
                            <span
                              {...proprietes(
                                { className: 'font-size-70' },
                                contexte,
                                etat,
                                'depression-treatment-6.1.1.0.0.0.0.1.0.0.0',
                                'span',
                              )}
                            >
                              {remplacerMarqueSite(
                                etat.textes['depression-treatment-6.1.1.0.0.0.0.1.0.0.0.0'] ??
                                  'Formation et ressources ',
                              )}
                              <span
                                {...proprietes(
                                  { className: 'text-underline' },
                                  contexte,
                                  etat,
                                  'depression-treatment-6.1.1.0.0.0.0.1.0.0.0.1',
                                  'span',
                                )}
                              >
                                {remplacerMarqueSite(
                                  etat.textes['depression-treatment-6.1.1.0.0.0.0.1.0.0.0.1.0'] ??
                                    'Agir ensemble',
                                )}
                              </span>
                              {remplacerMarqueSite(
                                etat.textes['depression-treatment-6.1.1.0.0.0.0.1.0.0.0.2'] ??
                                  ' SOS SMB accompagne les',
                              )}
                            </span>
                          </strong>
                        </span>
                      </h2>
                    )}
                  </div>
                  <div
                    {...proprietes(
                      { className: 'video-left-link' },
                      contexte,
                      etat,
                      'depression-treatment-6.1.1.0.0.0.1',
                      'div',
                    )}
                  >
                    <img
                      {...proprietes(
                        { alt: 'Illustration SOS SMB', src: '@photo', loading: 'lazy' },
                        contexte,
                        etat,
                        'depression-treatment-6.1.1.0.0.0.1.0',
                        'img',
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div
              {...proprietes(
                { className: 'video-bottom' },
                contexte,
                etat,
                'depression-treatment-6.1.1.1',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'container scroll-interval' },
                  contexte,
                  etat,
                  'depression-treatment-6.1.1.1.0',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'bottom-text-small' },
                    contexte,
                    etat,
                    'depression-treatment-6.1.1.1.0.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('depression-treatment-6.1.1.1.0.0.0') && (
                    <a
                      {...proprietes(
                        { className: 'button' },
                        contexte,
                        etat,
                        'depression-treatment-6.1.1.1.0.0.0',
                        'a',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['depression-treatment-6.1.1.1.0.0.0.0'] ?? 'En savoir plus',
                      )}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'depression-treatment-7': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-two-column ',
            id: 'strongminds-two-column-block_3c2d25a2269c24737cec7a1f896bc83e',
          },
          contexte,
          etat,
          'depression-treatment-7',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'depression-treatment-7.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'depression-treatment-7.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-two-column-block_3c2d25a2269c24737cec7a1f896bc83e {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-two-column-block_3c2d25a2269c24737cec7a1f896bc83e',
                className: 'cf block-strongminds-two-column text-and-button    ',
              },
              contexte,
              etat,
              'depression-treatment-7.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container ' },
                contexte,
                etat,
                'depression-treatment-7.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'left-column  scroll-interval' },
                  contexte,
                  etat,
                  'depression-treatment-7.1.1.0.0',
                  'div',
                )}
              >
                <span
                  {...proprietes(
                    { className: 'left-column-content ' },
                    contexte,
                    etat,
                    'depression-treatment-7.1.1.0.0.0',
                    'span',
                  )}
                >
                  {!etat.masques.has('depression-treatment-7.1.1.0.0.0.0') && (
                    <p
                      {...proprietes({}, contexte, etat, 'depression-treatment-7.1.1.0.0.0.0', 'p')}
                    >
                      {remplacerMarqueSite(
                        etat.textes['depression-treatment-7.1.1.0.0.0.0.0'] ?? 'La santé mentale',
                      )}
                    </p>
                  )}
                </span>
              </div>
              <div
                {...proprietes(
                  { className: 'right-column  scroll-interval' },
                  contexte,
                  etat,
                  'depression-treatment-7.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'right-column-content' },
                    contexte,
                    etat,
                    'depression-treatment-7.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('depression-treatment-7.1.1.0.1.0.0') && (
                    <a
                      {...proprietes(
                        { className: 'button button-green' },
                        contexte,
                        etat,
                        'depression-treatment-7.1.1.0.1.0.0',
                        'a',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['depression-treatment-7.1.1.0.1.0.0.0'] ?? 'En savoir plus',
                      )}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'depression-treatment-8': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-carousel ',
            id: 'strongminds-carousel-block_b380def9edfb5826cd154404d5b26052',
          },
          contexte,
          etat,
          'depression-treatment-8',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'depression-treatment-8.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'depression-treatment-8.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-carousel-block_b380def9edfb5826cd154404d5b26052 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-carousel-block_b380def9edfb5826cd154404d5b26052',
                className: 'block-strongminds-carousel cf thumbnail-circular',
              },
              contexte,
              etat,
              'depression-treatment-8.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container' },
                contexte,
                etat,
                'depression-treatment-8.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'carousel-container scroll-interval' },
                  contexte,
                  etat,
                  'depression-treatment-8.1.1.0.0',
                  'div',
                )}
              >
                <button
                  {...proprietes(
                    { className: 'slick-prev-custom' },
                    contexte,
                    etat,
                    'depression-treatment-8.1.1.0.0.0',
                    'button',
                  )}
                ></button>
                <div
                  {...proprietes(
                    { className: 'strongminds-carousel' },
                    contexte,
                    etat,
                    'depression-treatment-8.1.1.0.0.1',
                    'div',
                  )}
                >
                  {contexte.slots?.['carrousel'] ?? null}
                </div>
                <button
                  {...proprietes(
                    { className: 'slick-next-custom' },
                    contexte,
                    etat,
                    'depression-treatment-8.1.1.0.0.2',
                    'button',
                  )}
                ></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'scaling-through-partnerships-2': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_f8475666ef3810f834629ee895f639a8',
          },
          contexte,
          etat,
          'scaling-through-partnerships-2',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'scaling-through-partnerships-2.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'scaling-through-partnerships-2.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_f8475666ef3810f834629ee895f639a8 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_f8475666ef3810f834629ee895f639a8',
                className: 'block-strongminds-single-column bg-blue column-padding-regular',
              },
              contexte,
              etat,
              'scaling-through-partnerships-2.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small container-medium scroll-interval' },
                contexte,
                etat,
                'scaling-through-partnerships-2.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('scaling-through-partnerships-2.1.1.0.0') && (
                <h2
                  {...proprietes(
                    {},
                    contexte,
                    etat,
                    'scaling-through-partnerships-2.1.1.0.0',
                    'h2',
                  )}
                >
                  <span
                    {...proprietes(
                      { className: 'font-size-50 color-white' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-2.1.1.0.0.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['scaling-through-partnerships-2.1.1.0.0.0.0'] ??
                        'Formation et ressources',
                    )}
                  </span>
                </h2>
              )}
              {!etat.masques.has('scaling-through-partnerships-2.1.1.0.1') && (
                <p
                  {...proprietes(
                    { className: 'p2' },
                    contexte,
                    etat,
                    'scaling-through-partnerships-2.1.1.0.1',
                    'p',
                  )}
                >
                  <span
                    {...proprietes(
                      { className: 'font-glacial font-size-20 color-white' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-2.1.1.0.1.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['scaling-through-partnerships-2.1.1.0.1.0.0'] ??
                        'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux',
                    )}
                  </span>
                </p>
              )}
              <ul
                {...proprietes({}, contexte, etat, 'scaling-through-partnerships-2.1.1.0.2', 'ul')}
              >
                {!etat.masques.has('scaling-through-partnerships-2.1.1.0.2.0') && (
                  <li
                    {...proprietes(
                      { className: 'font-claude-response-body whitespace-normal break-words pl-2' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-2.1.1.0.2.0',
                      'li',
                    )}
                  >
                    <span
                      {...proprietes(
                        { className: 'color-white font-glacial font-size-20' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-2.1.1.0.2.0.0',
                        'span',
                      )}
                    >
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-2.1.1.0.2.0.0.0',
                          'strong',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-2.1.1.0.2.0.0.0.0'] ??
                            'SOS SMB',
                        )}
                      </strong>
                      <br
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-2.1.1.0.2.0.0.1',
                          'br',
                        )}
                      />
                      {remplacerMarqueSite(
                        etat.textes['scaling-through-partnerships-2.1.1.0.2.0.0.2'] ??
                          '\nNos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute,',
                      )}
                    </span>
                  </li>
                )}
                {!etat.masques.has('scaling-through-partnerships-2.1.1.0.2.1') && (
                  <li
                    {...proprietes(
                      { className: 'font-claude-response-body whitespace-normal break-words pl-2' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-2.1.1.0.2.1',
                      'li',
                    )}
                  >
                    <span
                      {...proprietes(
                        { className: 'color-white font-glacial font-size-20' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-2.1.1.0.2.1.0',
                        'span',
                      )}
                    >
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-2.1.1.0.2.1.0.0',
                          'strong',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-2.1.1.0.2.1.0.0.0'] ??
                            'La santé mentale',
                        )}
                      </strong>
                      <br
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-2.1.1.0.2.1.0.1',
                          'br',
                        )}
                      />
                      {remplacerMarqueSite(
                        etat.textes['scaling-through-partnerships-2.1.1.0.2.1.0.2'] ??
                          '\nDécouvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez',
                      )}
                    </span>
                  </li>
                )}
                {!etat.masques.has('scaling-through-partnerships-2.1.1.0.2.2') && (
                  <li
                    {...proprietes(
                      { className: 'font-claude-response-body whitespace-normal break-words pl-2' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-2.1.1.0.2.2',
                      'li',
                    )}
                  >
                    <span
                      {...proprietes(
                        { className: 'color-white font-glacial font-size-20' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-2.1.1.0.2.2.0',
                        'span',
                      )}
                    >
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-2.1.1.0.2.2.0.0',
                          'strong',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-2.1.1.0.2.2.0.0.0'] ??
                            'Ensemble, nous favorisons des',
                        )}
                      </strong>
                      <br
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-2.1.1.0.2.2.0.1',
                          'br',
                        )}
                      />
                      {remplacerMarqueSite(
                        etat.textes['scaling-through-partnerships-2.1.1.0.2.2.0.2'] ??
                          '\nSOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes',
                      )}
                    </span>
                  </li>
                )}
                {!etat.masques.has('scaling-through-partnerships-2.1.1.0.2.3') && (
                  <li
                    {...proprietes(
                      { className: 'font-claude-response-body whitespace-normal break-words pl-2' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-2.1.1.0.2.3',
                      'li',
                    )}
                  >
                    <span
                      {...proprietes(
                        { className: 'color-white font-glacial font-size-20' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-2.1.1.0.2.3.0',
                        'span',
                      )}
                    >
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-2.1.1.0.2.3.0.0',
                          'strong',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-2.1.1.0.2.3.0.0.0'] ?? 'Nos',
                        )}
                      </strong>
                      <br
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-2.1.1.0.2.3.0.1',
                          'br',
                        )}
                      />
                      {remplacerMarqueSite(
                        etat.textes['scaling-through-partnerships-2.1.1.0.2.3.0.2'] ??
                          '\nLa santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La',
                      )}
                    </span>
                  </li>
                )}
                {!etat.masques.has('scaling-through-partnerships-2.1.1.0.2.4') && (
                  <li
                    {...proprietes(
                      { className: 'font-claude-response-body whitespace-normal break-words pl-2' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-2.1.1.0.2.4',
                      'li',
                    )}
                  >
                    <span
                      {...proprietes(
                        { className: 'color-white font-glacial font-size-20' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-2.1.1.0.2.4.0',
                        'span',
                      )}
                    >
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-2.1.1.0.2.4.0.0',
                          'strong',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-2.1.1.0.2.4.0.0.0'] ??
                            'Découvrez',
                        )}
                      </strong>
                      <br
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-2.1.1.0.2.4.0.1',
                          'br',
                        )}
                      />
                      {remplacerMarqueSite(
                        etat.textes['scaling-through-partnerships-2.1.1.0.2.4.0.2'] ??
                          '\nEnsemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et',
                      )}
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'scaling-through-partnerships-3': (contexte, etat) => {
    const TitrePrincipal = contexte.secondaire ? 'h2' : 'h1';
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-divided-columns ',
            id: 'strongminds-divided-columns-block_9b57986d92fe35250c325e7c20c5f58d',
          },
          contexte,
          etat,
          'scaling-through-partnerships-3',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'scaling-through-partnerships-3.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'scaling-through-partnerships-3.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-divided-columns-block_9b57986d92fe35250c325e7c20c5f58d {\n\t\t\n\t\t\n\t\t\n\t}\n\n\t#strongminds-divided-columns-block_9b57986d92fe35250c325e7c20c5f58d.bg-white .divided-columns.carousel-yes:after {\n\t\tbackground-color: #fff;\n\t}\n\t#strongminds-divided-columns-block_9b57986d92fe35250c325e7c20c5f58d.bg-black .divided-columns.carousel-yes:after {\n\t\tbackground-color: #494F56;\n\t}\n\t#strongminds-divided-columns-block_9b57986d92fe35250c325e7c20c5f58d.bg-blue .divided-columns.carousel-yes:after {\n    background-color: #1E6184;\n\t}\n\t#strongminds-divided-columns-block_9b57986d92fe35250c325e7c20c5f58d.bg-light-blue .divided-columns.carousel-yes:after {\n\t\tbackground-color: #CDDEEA;\n\t}\n\t#strongminds-divided-columns-block_9b57986d92fe35250c325e7c20c5f58d.bg-dark-blue .divided-columns.carousel-yes:after {\n\t\tbackground-color: #003E5D;\n\t}\n\t#strongminds-divided-columns-block_9b57986d92fe35250c325e7c20c5f58d.bg-yellow .divided-columns.carousel-yes:after {\n\t\tbackground-color: #F4B438;\n\t}\n\t#strongminds-divided-columns-block_9b57986d92fe35250c325e7c20c5f58d.bg-green .divided-columns.carousel-yes:after {\n\t\tbackground-color: #236F77;\n\t}\n\n\n\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-divided-columns-block_9b57986d92fe35250c325e7c20c5f58d',
                className: 'block-strongminds-divided-columns bg-white divider-color-bg-yellow ',
              },
              contexte,
              etat,
              'scaling-through-partnerships-3.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium scroll-interval' },
                contexte,
                etat,
                'scaling-through-partnerships-3.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'content-above-columns' },
                  contexte,
                  etat,
                  'scaling-through-partnerships-3.1.1.0.0',
                  'div',
                )}
              >
                {!etat.masques.has('scaling-through-partnerships-3.1.1.0.0.0') && (
                  <TitrePrincipal
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'scaling-through-partnerships-3.1.1.0.0.0',
                      'h1',
                    )}
                  >
                    <span
                      {...proprietes(
                        { className: 'color-blue' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.0.0.0',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['scaling-through-partnerships-3.1.1.0.0.0.0.0'] ??
                          'Nos partenariats',
                      )}
                    </span>
                  </TitrePrincipal>
                )}
              </div>
              <div
                {...proprietes(
                  { className: 'divided-columns six-columns carousel-no ' },
                  contexte,
                  etat,
                  'scaling-through-partnerships-3.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'scaling-through-partnerships-3.1.1.0.1.0',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      { className: 'column-header' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-3.1.1.0.1.0.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.0.0.0') && (
                      <h3
                        {...proprietes(
                          { style: 'text-align: left' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.0.0.0',
                          'h3',
                        )}
                      >
                        <a
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'scaling-through-partnerships-3.1.1.0.1.0.0.0.0',
                            'a',
                          )}
                        >
                          <span
                            {...proprietes(
                              { className: 'font-bebas color-green' },
                              contexte,
                              etat,
                              'scaling-through-partnerships-3.1.1.0.1.0.0.0.0.0',
                              'span',
                            )}
                          >
                            {remplacerMarqueSite(
                              etat.textes['scaling-through-partnerships-3.1.1.0.1.0.0.0.0.0.0'] ??
                                'Découvrir',
                            )}
                          </span>
                        </a>
                      </h3>
                    )}
                  </div>
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.0.1') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.0.1',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.0.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.0.1.0.0'] ??
                            'La santé',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.0.2') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.0.2',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.0.2.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.0.2.0.0'] ??
                            'Découvrez les ressources et',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.0.3') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.0.3',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.0.3.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.0.3.0.0'] ??
                            'Ensemble, nous',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.0.4') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.0.4',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.0.4.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.0.4.0.0'] ??
                            'SOS SMB',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.0.5') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.0.5',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.0.5.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.0.5.0.0'] ??
                            'Nos actions',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.0.6') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.0.6',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.0.6.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.0.6.0.0'] ??
                            'La santé',
                        )}
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'scaling-through-partnerships-3.1.1.0.1.1',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      { className: 'column-header' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-3.1.1.0.1.1.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.1.0.0') && (
                      <h3
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.1.0.0',
                          'h3',
                        )}
                      >
                        <a
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'scaling-through-partnerships-3.1.1.0.1.1.0.0.0',
                            'a',
                          )}
                        >
                          <span
                            {...proprietes(
                              { className: 'color-green font-bebas' },
                              contexte,
                              etat,
                              'scaling-through-partnerships-3.1.1.0.1.1.0.0.0.0',
                              'span',
                            )}
                          >
                            {remplacerMarqueSite(
                              etat.textes['scaling-through-partnerships-3.1.1.0.1.1.0.0.0.0.0'] ??
                                'Nous contacter',
                            )}
                          </span>
                        </a>
                      </h3>
                    )}
                  </div>
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.1.1') && (
                    <p
                      {...proprietes(
                        { className: 'p1', style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.1.1',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.1.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.1.1.0.0'] ??
                            'Ensemble, nous favorisons',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.1.2') && (
                    <p
                      {...proprietes(
                        { className: 'p1', style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.1.2',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.1.2.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.1.2.0.0'] ??
                            'SOS SMB accompagne les personnes',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.1.3') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.1.3',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.1.3.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.1.3.0.0'] ??
                            'Nos actions associent',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.1.4') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.1.4',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.1.4.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.1.4.0.0'] ??
                            'La santé mentale est un droit pour',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.1.5') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.1.5',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.1.5.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.1.5.0.0'] ??
                            'Découvrez les ressources et les',
                        )}
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'scaling-through-partnerships-3.1.1.0.1.2',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      { className: 'column-header' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-3.1.1.0.1.2.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.2.0.0') && (
                      <h3
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.2.0.0',
                          'h3',
                        )}
                      >
                        <a
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'scaling-through-partnerships-3.1.1.0.1.2.0.0.0',
                            'a',
                          )}
                        >
                          <span
                            {...proprietes(
                              { className: 'font-bebas color-green' },
                              contexte,
                              etat,
                              'scaling-through-partnerships-3.1.1.0.1.2.0.0.0.0',
                              'span',
                            )}
                          >
                            {remplacerMarqueSite(
                              etat.textes['scaling-through-partnerships-3.1.1.0.1.2.0.0.0.0.0'] ??
                                'Nous contacter',
                            )}
                          </span>
                        </a>
                      </h3>
                    )}
                  </div>
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.2.1') && (
                    <p
                      {...proprietes(
                        { className: 'p1', style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.2.1',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.2.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.2.1.0.0'] ??
                            'SOS SMB accompagne',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.2.2') && (
                    <p
                      {...proprietes(
                        { className: 'p1', style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.2.2',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.2.2.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.2.2.0.0'] ??
                            'Nos actions associent',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.2.3') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.2.3',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.2.3.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.2.3.0.0'] ??
                            'La santé mentale est un droit pour',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.2.4') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.2.4',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.2.4.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.2.4.0.0'] ??
                            'Découvrez les ressources et',
                        )}
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'scaling-through-partnerships-3.1.1.0.1.3',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      { className: 'column-header' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-3.1.1.0.1.3.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.3.0.0') && (
                      <h3
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.3.0.0',
                          'h3',
                        )}
                      >
                        <a
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'scaling-through-partnerships-3.1.1.0.1.3.0.0.0',
                            'a',
                          )}
                        >
                          <span
                            {...proprietes(
                              { className: 'color-green font-bebas' },
                              contexte,
                              etat,
                              'scaling-through-partnerships-3.1.1.0.1.3.0.0.0.0',
                              'span',
                            )}
                          >
                            {remplacerMarqueSite(
                              etat.textes['scaling-through-partnerships-3.1.1.0.1.3.0.0.0.0.0'] ??
                                'Découvrir',
                            )}
                          </span>
                        </a>
                      </h3>
                    )}
                  </div>
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.3.1') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.3.1',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.3.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.3.1.0.0'] ??
                            'SOS SMB accompagne',
                        )}
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'scaling-through-partnerships-3.1.1.0.1.4',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      { className: 'column-header' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-3.1.1.0.1.4.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.4.0.0') && (
                      <h3
                        {...proprietes(
                          { style: 'text-align: center' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.4.0.0',
                          'h3',
                        )}
                      >
                        <a
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'scaling-through-partnerships-3.1.1.0.1.4.0.0.0',
                            'a',
                          )}
                        >
                          <strong
                            {...proprietes(
                              {},
                              contexte,
                              etat,
                              'scaling-through-partnerships-3.1.1.0.1.4.0.0.0.0',
                              'strong',
                            )}
                          >
                            <span
                              {...proprietes(
                                { className: 'color-green font-bebas' },
                                contexte,
                                etat,
                                'scaling-through-partnerships-3.1.1.0.1.4.0.0.0.0.0',
                                'span',
                              )}
                            >
                              {remplacerMarqueSite(
                                etat.textes[
                                  'scaling-through-partnerships-3.1.1.0.1.4.0.0.0.0.0.0'
                                ] ?? 'En savoir plus',
                              )}
                            </span>
                          </strong>
                        </a>
                      </h3>
                    )}
                  </div>
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.4.1') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.4.1',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-20' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.4.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.4.1.0.0'] ??
                            'La santé mentale',
                        )}
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'scaling-through-partnerships-3.1.1.0.1.5',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      { className: 'column-header' },
                      contexte,
                      etat,
                      'scaling-through-partnerships-3.1.1.0.1.5.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.5.0.0') && (
                      <h3
                        {...proprietes(
                          { style: 'text-align: center' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.5.0.0',
                          'h3',
                        )}
                      >
                        <a
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'scaling-through-partnerships-3.1.1.0.1.5.0.0.0',
                            'a',
                          )}
                        >
                          <strong
                            {...proprietes(
                              {},
                              contexte,
                              etat,
                              'scaling-through-partnerships-3.1.1.0.1.5.0.0.0.0',
                              'strong',
                            )}
                          >
                            <span
                              {...proprietes(
                                { className: 'color-green font-bebas' },
                                contexte,
                                etat,
                                'scaling-through-partnerships-3.1.1.0.1.5.0.0.0.0.0',
                                'span',
                              )}
                            >
                              {remplacerMarqueSite(
                                etat.textes[
                                  'scaling-through-partnerships-3.1.1.0.1.5.0.0.0.0.0.0'
                                ] ?? 'Nous contacter',
                              )}
                            </span>
                          </strong>
                        </a>
                      </h3>
                    )}
                  </div>
                  {!etat.masques.has('scaling-through-partnerships-3.1.1.0.1.5.1') && (
                    <p
                      {...proprietes(
                        { style: 'text-align: center' },
                        contexte,
                        etat,
                        'scaling-through-partnerships-3.1.1.0.1.5.1',
                        'p',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-24' },
                          contexte,
                          etat,
                          'scaling-through-partnerships-3.1.1.0.1.5.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['scaling-through-partnerships-3.1.1.0.1.5.1.0.0'] ??
                            'Ensemble, nous favorisons',
                        )}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'strongminds-faqs-1': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-two-column ',
            id: 'strongminds-two-column-block_97d45a5ad308d4c8bab4402671d58e40',
          },
          contexte,
          etat,
          'strongminds-faqs-1',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'strongminds-faqs-1.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes({ className: 'cls-inner' }, contexte, etat, 'strongminds-faqs-1.1', 'div')}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-two-column-block_97d45a5ad308d4c8bab4402671d58e40 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-two-column-block_97d45a5ad308d4c8bab4402671d58e40',
                className: 'cf block-strongminds-two-column fifty-fifty    ',
              },
              contexte,
              etat,
              'strongminds-faqs-1.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium' },
                contexte,
                etat,
                'strongminds-faqs-1.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'left-column bg-white scroll-interval' },
                  contexte,
                  etat,
                  'strongminds-faqs-1.1.1.0.0',
                  'div',
                )}
              >
                <span
                  {...proprietes(
                    { className: 'left-column-content ' },
                    contexte,
                    etat,
                    'strongminds-faqs-1.1.1.0.0.0',
                    'span',
                  )}
                >
                  {!etat.masques.has('strongminds-faqs-1.1.1.0.0.0.0') && (
                    <p {...proprietes({}, contexte, etat, 'strongminds-faqs-1.1.1.0.0.0.0', 'p')}>
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'strongminds-faqs-1.1.1.0.0.0.0.0',
                          'strong',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'color-blue' },
                            contexte,
                            etat,
                            'strongminds-faqs-1.1.1.0.0.0.0.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['strongminds-faqs-1.1.1.0.0.0.0.0.0.0'] ??
                              'La santé mentale est un droit pour tous et mérite une ',
                          )}
                        </span>
                      </strong>
                    </p>
                  )}
                  {!etat.masques.has('strongminds-faqs-1.1.1.0.0.0.1') && (
                    <p {...proprietes({}, contexte, etat, 'strongminds-faqs-1.1.1.0.0.0.1', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['strongminds-faqs-1.1.1.0.0.0.1.0'] ??
                          'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien',
                      )}
                    </p>
                  )}
                  {!etat.masques.has('strongminds-faqs-1.1.1.0.0.0.2') && (
                    <p {...proprietes({}, contexte, etat, 'strongminds-faqs-1.1.1.0.0.0.2', 'p')}>
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'strongminds-faqs-1.1.1.0.0.0.2.0',
                          'strong',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'color-blue' },
                            contexte,
                            etat,
                            'strongminds-faqs-1.1.1.0.0.0.2.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['strongminds-faqs-1.1.1.0.0.0.2.0.0.0'] ??
                              'Ensemble, nous favorisons des ',
                          )}
                        </span>
                      </strong>
                    </p>
                  )}
                  {!etat.masques.has('strongminds-faqs-1.1.1.0.0.0.3') && (
                    <p {...proprietes({}, contexte, etat, 'strongminds-faqs-1.1.1.0.0.0.3', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['strongminds-faqs-1.1.1.0.0.0.3.0'] ??
                          'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche',
                      )}
                    </p>
                  )}
                  {!etat.masques.has('strongminds-faqs-1.1.1.0.0.0.4') && (
                    <p {...proprietes({}, contexte, etat, 'strongminds-faqs-1.1.1.0.0.0.4', 'p')}>
                      <span
                        {...proprietes(
                          { style: 'color: #1e6184;' },
                          contexte,
                          etat,
                          'strongminds-faqs-1.1.1.0.0.0.4.0',
                          'span',
                        )}
                      >
                        <b
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'strongminds-faqs-1.1.1.0.0.0.4.0.0',
                            'b',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['strongminds-faqs-1.1.1.0.0.0.4.0.0.0'] ??
                              'Nos actions associent écoute, prévention, sensibilisation et formation. Nos ',
                          )}
                        </b>
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('strongminds-faqs-1.1.1.0.0.0.5') && (
                    <p {...proprietes({}, contexte, etat, 'strongminds-faqs-1.1.1.0.0.0.5', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['strongminds-faqs-1.1.1.0.0.0.5.0'] ??
                          'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une',
                      )}
                    </p>
                  )}
                  {!etat.masques.has('strongminds-faqs-1.1.1.0.0.0.6') && (
                    <p {...proprietes({}, contexte, etat, 'strongminds-faqs-1.1.1.0.0.0.6', 'p')}>
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'strongminds-faqs-1.1.1.0.0.0.6.0',
                          'strong',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'color-blue' },
                            contexte,
                            etat,
                            'strongminds-faqs-1.1.1.0.0.0.6.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['strongminds-faqs-1.1.1.0.0.0.6.0.0.0'] ??
                              'Découvrez les ressources et les possibilités de soutien proposées par ',
                          )}
                        </span>
                      </strong>
                    </p>
                  )}
                  {!etat.masques.has('strongminds-faqs-1.1.1.0.0.0.7') && (
                    <p {...proprietes({}, contexte, etat, 'strongminds-faqs-1.1.1.0.0.0.7', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['strongminds-faqs-1.1.1.0.0.0.7.0'] ??
                          'Ensemble, nous favorisons des échanges respectueux ',
                      )}
                      <span
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'strongminds-faqs-1.1.1.0.0.0.7.1',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['strongminds-faqs-1.1.1.0.0.0.7.1.0'] ?? 'En savoir plus',
                        )}
                      </span>
                      {remplacerMarqueSite(
                        etat.textes['strongminds-faqs-1.1.1.0.0.0.7.2'] ?? 'Nos',
                      )}
                    </p>
                  )}
                </span>
              </div>
              <div
                {...proprietes(
                  { className: 'right-column bg-white scroll-interval' },
                  contexte,
                  etat,
                  'strongminds-faqs-1.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'right-column-content' },
                    contexte,
                    etat,
                    'strongminds-faqs-1.1.1.0.1.0',
                    'div',
                  )}
                >
                  {contexte.slots?.['faq'] ?? null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'why-mental-health-0': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-hero ',
            id: 'strongminds-hero-block_05e4a91ef75590cc0c4c37b396195334',
          },
          contexte,
          etat,
          'why-mental-health-0',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'why-mental-health-0.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'why-mental-health-0.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n    #strongminds-hero-block_05e4a91ef75590cc0c4c37b396195334 {\n        background-image: url("__VISUEL__");\n        background-size: cover;\n        background-position: center center;\n    }\n\n        @media (max-width: 1023px) {\n        #strongminds-hero-block_05e4a91ef75590cc0c4c37b396195334 {\n            /* If there is a tablet image, it overrides the desktop image */\n            background-image: url("__VISUEL__");\n            background-size: cover;\n            background-position: center center !important;\n        }\n    }\n\t\t\t@media (max-width: 768px) and (orientation: portrait) {\n\t\t\t\n\t\t\t#strongminds-hero-block_05e4a91ef75590cc0c4c37b396195334 {\n\t\t\t\tbackground-image: url("__VISUEL__");\n\t\t\t\tbackground-size: cover;\n\t\t\t\tbackground-position: center center !important;\n\t\t\t}\n\t\t\t\n\t\t}\n\t    @media (max-width: 768px) and (orientation: landscape) {\n        #strongminds-hero-block_05e4a91ef75590cc0c4c37b396195334 {\n            background-image: url("__VISUEL__");\n            background-size: cover;\n            background-position: center center !important;\n        }\n    }\n\n    ',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-hero-block_05e4a91ef75590cc0c4c37b396195334',
                className:
                  'block-strongminds-hero text-left background-position-bottom-right height-fixed',
              },
              contexte,
              etat,
              'why-mental-health-0.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium scroll-2' },
                contexte,
                etat,
                'why-mental-health-0.1.1.0',
                'div',
              )}
            >
              <span
                {...proprietes(
                  { className: 'main-text' },
                  contexte,
                  etat,
                  'why-mental-health-0.1.1.0.0',
                  'span',
                )}
              >
                {!etat.masques.has('why-mental-health-0.1.1.0.0.0') && (
                  <p {...proprietes({}, contexte, etat, 'why-mental-health-0.1.1.0.0.0', 'p')}>
                    <strong
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'why-mental-health-0.1.1.0.0.0.0',
                        'strong',
                      )}
                    >
                      <span
                        {...proprietes(
                          { className: 'color-white font-size-70' },
                          contexte,
                          etat,
                          'why-mental-health-0.1.1.0.0.0.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-0.1.1.0.0.0.0.0.0'] ?? 'Titre',
                        )}
                      </span>
                    </strong>
                  </p>
                )}
              </span>
            </div>
            <img
              {...proprietes(
                { decoding: 'async', className: 'right-flourish', alt: '', src: '@ornement-droit' },
                contexte,
                etat,
                'why-mental-health-0.1.1.1',
                'img',
              )}
            />
            <div
              {...proprietes(
                { className: 'hero-gradient-wrap' },
                contexte,
                etat,
                'why-mental-health-0.1.1.2',
                'div',
              )}
            ></div>
          </div>
        </div>
      </section>
    );
  },
  'why-mental-health-1': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-two-column ',
            id: 'strongminds-two-column-block_5af2ec39cc564f774d056432ea1abe66',
          },
          contexte,
          etat,
          'why-mental-health-1',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'why-mental-health-1.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'why-mental-health-1.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-two-column-block_5af2ec39cc564f774d056432ea1abe66 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-two-column-block_5af2ec39cc564f774d056432ea1abe66',
                className: 'cf block-strongminds-two-column two-columns-text    ',
              },
              contexte,
              etat,
              'why-mental-health-1.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium' },
                contexte,
                etat,
                'why-mental-health-1.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'left-column  scroll-interval' },
                  contexte,
                  etat,
                  'why-mental-health-1.1.1.0.0',
                  'div',
                )}
              >
                <span
                  {...proprietes(
                    { className: 'left-column-content ' },
                    contexte,
                    etat,
                    'why-mental-health-1.1.1.0.0.0',
                    'span',
                  )}
                >
                  {!etat.masques.has('why-mental-health-1.1.1.0.0.0.0') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-1.1.1.0.0.0.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-yellow' },
                          contexte,
                          etat,
                          'why-mental-health-1.1.1.0.0.0.0.0',
                          'span',
                        )}
                      >
                        <strong
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'why-mental-health-1.1.1.0.0.0.0.0.0',
                            'strong',
                          )}
                        >
                          <span
                            {...proprietes(
                              { className: 'font-size-25' },
                              contexte,
                              etat,
                              'why-mental-health-1.1.1.0.0.0.0.0.0.0',
                              'span',
                            )}
                          >
                            {remplacerMarqueSite(
                              etat.textes['why-mental-health-1.1.1.0.0.0.0.0.0.0.0'] ?? 'SOS SMB',
                            )}
                          </span>
                        </strong>
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-1.1.1.0.0.0.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-1.1.1.0.0.0.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'sm-heading' },
                          contexte,
                          etat,
                          'why-mental-health-1.1.1.0.0.0.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-1.1.1.0.0.0.1.0.0'] ??
                            'Nos actions associent écoute, prévention, sensibilisation et formation.',
                        )}
                      </span>
                    </p>
                  )}
                </span>
              </div>
              <div
                {...proprietes(
                  { className: 'right-column  ' },
                  contexte,
                  etat,
                  'why-mental-health-1.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'right-column-content' },
                    contexte,
                    etat,
                    'why-mental-health-1.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('why-mental-health-1.1.1.0.1.0.0') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-1.1.1.0.1.0.0', 'p')}>
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-1.1.1.0.1.0.0.0',
                          'strong',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-1.1.1.0.1.0.0.0.0'] ?? 'La santé mentale',
                        )}
                        <br
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'why-mental-health-1.1.1.0.1.0.0.0.1',
                            'br',
                          )}
                        />
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-1.1.1.0.1.0.0.0.2'] ?? '\n',
                        )}
                      </strong>
                      {remplacerMarqueSite(
                        etat.textes['why-mental-health-1.1.1.0.1.0.0.1'] ??
                          'Découvrez les ressources et',
                      )}
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-1.1.1.0.1.0.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-1.1.1.0.1.0.1', 'p')}>
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-1.1.1.0.1.0.1.0',
                          'strong',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-1.1.1.0.1.0.1.0.0'] ??
                            'Ensemble, nous favorisons des échanges',
                        )}
                        <br
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'why-mental-health-1.1.1.0.1.0.1.0.1',
                            'br',
                          )}
                        />
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-1.1.1.0.1.0.1.0.2'] ?? '\n',
                        )}
                      </strong>
                      {remplacerMarqueSite(
                        etat.textes['why-mental-health-1.1.1.0.1.0.1.1'] ??
                          'SOS SMB accompagne les personnes et les communautés',
                      )}
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-1.1.1.0.1.0.2') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-1.1.1.0.1.0.2', 'p')}>
                      <strong
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-1.1.1.0.1.0.2.0',
                          'strong',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-1.1.1.0.1.0.2.0.0'] ??
                            'Nos actions associent',
                        )}
                        <br
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'why-mental-health-1.1.1.0.1.0.2.0.1',
                            'br',
                          )}
                        />
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-1.1.1.0.1.0.2.0.2'] ?? '\n',
                        )}
                      </strong>
                      {remplacerMarqueSite(
                        etat.textes['why-mental-health-1.1.1.0.1.0.2.1'] ??
                          'La santé mentale est un droit',
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'why-mental-health-2': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-two-column ',
            id: 'strongminds-two-column-block_18a6600b2d8de951d0ec419d07a5f6d1',
          },
          contexte,
          etat,
          'why-mental-health-2',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'why-mental-health-2.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'why-mental-health-2.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-two-column-block_18a6600b2d8de951d0ec419d07a5f6d1 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-two-column-block_18a6600b2d8de951d0ec419d07a5f6d1',
                className: 'cf block-strongminds-two-column fifty-fifty    ',
              },
              contexte,
              etat,
              'why-mental-health-2.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium' },
                contexte,
                etat,
                'why-mental-health-2.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'left-column bg-blue scroll-interval' },
                  contexte,
                  etat,
                  'why-mental-health-2.1.1.0.0',
                  'div',
                )}
              >
                <span
                  {...proprietes(
                    { className: 'left-column-content ' },
                    contexte,
                    etat,
                    'why-mental-health-2.1.1.0.0.0',
                    'span',
                  )}
                >
                  {!etat.masques.has('why-mental-health-2.1.1.0.0.0.0') && (
                    <h2
                      {...proprietes({}, contexte, etat, 'why-mental-health-2.1.1.0.0.0.0', 'h2')}
                    >
                      <span
                        {...proprietes(
                          { className: 'font-size-50 color-white' },
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.0.0.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-2.1.1.0.0.0.0.0.0'] ??
                            'Formation et ressources',
                        )}
                        <br
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.0.0.0.0.1',
                            'br',
                          )}
                        />
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-2.1.1.0.0.0.0.0.2'] ?? '\n',
                        )}
                      </span>
                    </h2>
                  )}
                  {!etat.masques.has('why-mental-health-2.1.1.0.0.0.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-2.1.1.0.0.0.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-24 color-white' },
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.0.0.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-2.1.1.0.0.0.1.0.0'] ??
                            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des',
                        )}
                        <br
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.0.0.1.0.1',
                            'br',
                          )}
                        />
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-2.1.1.0.0.0.1.0.2'] ?? '\n',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-2.1.1.0.0.0.2') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-2.1.1.0.0.0.2', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-24 color-white' },
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.0.0.2.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-2.1.1.0.0.0.2.0.0'] ??
                            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB ',
                        )}
                      </span>
                      <span
                        {...proprietes(
                          { className: 'font-size-24 color-white' },
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.0.0.2.1',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-2.1.1.0.0.0.2.1.0'] ??
                            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute,',
                        )}
                      </span>
                    </p>
                  )}
                </span>
              </div>
              <div
                {...proprietes(
                  { className: 'right-column bg-light-blue scroll-interval' },
                  contexte,
                  etat,
                  'why-mental-health-2.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'right-column-content' },
                    contexte,
                    etat,
                    'why-mental-health-2.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('why-mental-health-2.1.1.0.1.0.0') && (
                    <h3
                      {...proprietes({}, contexte, etat, 'why-mental-health-2.1.1.0.1.0.0', 'h3')}
                    >
                      <span
                        {...proprietes(
                          { className: 'color-blue' },
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-2.1.1.0.1.0.0.0.0'] ??
                            'Prévention et sensibilisation',
                        )}
                      </span>
                    </h3>
                  )}
                  <ul {...proprietes({}, contexte, etat, 'why-mental-health-2.1.1.0.1.0.1', 'ul')}>
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.0') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.0',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.0.0.0'] ?? 'Découvrez les',
                          )}
                        </span>
                      </li>
                    )}
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.1') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.1',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.1.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.1.0.0'] ??
                              'Ensemble, nous favorisons des',
                          )}
                        </span>
                      </li>
                    )}
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.2') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.2',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.2.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.2.0.0'] ??
                              'SOS SMB accompagne',
                          )}
                        </span>
                      </li>
                    )}
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.3') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.3',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.3.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.3.0.0'] ??
                              'Nos actions associent écoute,',
                          )}
                        </span>
                      </li>
                    )}
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.4') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.4',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.4.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.4.0.0'] ??
                              'La santé mentale est un droit pour tous et',
                          )}
                        </span>
                      </li>
                    )}
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.5') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.5',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.5.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.5.0.0'] ??
                              'Découvrez les ressources et les possibilités',
                          )}
                        </span>
                      </li>
                    )}
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.6') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.6',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.6.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.6.0.0'] ??
                              'Ensemble, nous favorisons des échanges respectueux',
                          )}
                        </span>
                      </li>
                    )}
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.7') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.7',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.7.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.7.0.0'] ??
                              'SOS SMB accompagne les',
                          )}
                        </span>
                      </li>
                    )}
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.8') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.8',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.8.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.8.0.0'] ??
                              'Nos actions associent écoute,',
                          )}
                        </span>
                      </li>
                    )}
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.9') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.9',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.9.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.9.0.0'] ??
                              'La santé mentale est',
                          )}
                        </span>
                      </li>
                    )}
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.10') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.10',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.10.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.10.0.0'] ??
                              'Découvrez les ressources et les possibilités de soutien proposées par',
                          )}
                        </span>
                      </li>
                    )}
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.11') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.11',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.11.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.11.0.0'] ??
                              'Ensemble, nous favorisons des échanges respectueux et accessibles à',
                          )}
                        </span>
                      </li>
                    )}
                    {!etat.masques.has('why-mental-health-2.1.1.0.1.0.1.12') && (
                      <li
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-2.1.1.0.1.0.1.12',
                          'li',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'font-size-20' },
                            contexte,
                            etat,
                            'why-mental-health-2.1.1.0.1.0.1.12.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-2.1.1.0.1.0.1.12.0.0'] ??
                              'SOS SMB accompagne les personnes et les',
                          )}
                        </span>
                      </li>
                    )}
                  </ul>
                  <p
                    {...proprietes({}, contexte, etat, 'why-mental-health-2.1.1.0.1.0.2', 'p')}
                  ></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'why-mental-health-3': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_58058081ce3e7658b1e180a45d717fea',
          },
          contexte,
          etat,
          'why-mental-health-3',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'why-mental-health-3.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'why-mental-health-3.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_58058081ce3e7658b1e180a45d717fea {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_58058081ce3e7658b1e180a45d717fea',
                className: 'block-strongminds-single-column bg-white column-padding-small',
              },
              contexte,
              etat,
              'why-mental-health-3.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small container-medium scroll-interval' },
                contexte,
                etat,
                'why-mental-health-3.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('why-mental-health-3.1.1.0.0') && (
                <p
                  {...proprietes(
                    { className: 'isSelectedEnd', style: 'text-align: left' },
                    contexte,
                    etat,
                    'why-mental-health-3.1.1.0.0',
                    'p',
                  )}
                >
                  <span
                    {...proprietes(
                      { className: 'font-size-25' },
                      contexte,
                      etat,
                      'why-mental-health-3.1.1.0.0.0',
                      'span',
                    )}
                  >
                    <span
                      {...proprietes(
                        { className: 'sm-heading color-white' },
                        contexte,
                        etat,
                        'why-mental-health-3.1.1.0.0.0.0',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['why-mental-health-3.1.1.0.0.0.0.0'] ?? 'Nos actions associent',
                      )}
                      <br
                        {...proprietes(
                          {},
                          contexte,
                          etat,
                          'why-mental-health-3.1.1.0.0.0.0.1',
                          'br',
                        )}
                      />
                      {remplacerMarqueSite(
                        etat.textes['why-mental-health-3.1.1.0.0.0.0.2'] ?? '\nLa santé mentale',
                      )}
                    </span>
                    <br
                      {...proprietes({}, contexte, etat, 'why-mental-health-3.1.1.0.0.0.1', 'br')}
                    />
                    {remplacerMarqueSite(etat.textes['why-mental-health-3.1.1.0.0.0.2'] ?? '\n')}
                  </span>
                </p>
              )}
              {!etat.masques.has('why-mental-health-3.1.1.0.1') && (
                <p {...proprietes({}, contexte, etat, 'why-mental-health-3.1.1.0.1', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'weight-regular font-size-24' },
                      contexte,
                      etat,
                      'why-mental-health-3.1.1.0.1.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['why-mental-health-3.1.1.0.1.0.0'] ??
                        'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées',
                    )}
                  </span>
                </p>
              )}
              {!etat.masques.has('why-mental-health-3.1.1.0.2') && (
                <p {...proprietes({}, contexte, etat, 'why-mental-health-3.1.1.0.2', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'weight-regular font-size-24' },
                      contexte,
                      etat,
                      'why-mental-health-3.1.1.0.2.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['why-mental-health-3.1.1.0.2.0.0'] ??
                        'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles',
                    )}
                  </span>
                </p>
              )}
              {!etat.masques.has('why-mental-health-3.1.1.0.3') && (
                <p {...proprietes({}, contexte, etat, 'why-mental-health-3.1.1.0.3', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'weight-regular font-size-24' },
                      contexte,
                      etat,
                      'why-mental-health-3.1.1.0.3.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['why-mental-health-3.1.1.0.3.0.0'] ??
                        'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche',
                    )}
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  },
  'why-mental-health-4': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-divided-columns ',
            id: 'strongminds-divided-columns-block_de2011b8c8a58eeb48df926f8e49fe68',
          },
          contexte,
          etat,
          'why-mental-health-4',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'why-mental-health-4.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'why-mental-health-4.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-divided-columns-block_de2011b8c8a58eeb48df926f8e49fe68 {\n\t\t\n\t\t\n\t\t\n\t}\n\n\t#strongminds-divided-columns-block_de2011b8c8a58eeb48df926f8e49fe68.bg-white .divided-columns.carousel-yes:after {\n\t\tbackground-color: #fff;\n\t}\n\t#strongminds-divided-columns-block_de2011b8c8a58eeb48df926f8e49fe68.bg-black .divided-columns.carousel-yes:after {\n\t\tbackground-color: #494F56;\n\t}\n\t#strongminds-divided-columns-block_de2011b8c8a58eeb48df926f8e49fe68.bg-blue .divided-columns.carousel-yes:after {\n    background-color: #1E6184;\n\t}\n\t#strongminds-divided-columns-block_de2011b8c8a58eeb48df926f8e49fe68.bg-light-blue .divided-columns.carousel-yes:after {\n\t\tbackground-color: #CDDEEA;\n\t}\n\t#strongminds-divided-columns-block_de2011b8c8a58eeb48df926f8e49fe68.bg-dark-blue .divided-columns.carousel-yes:after {\n\t\tbackground-color: #003E5D;\n\t}\n\t#strongminds-divided-columns-block_de2011b8c8a58eeb48df926f8e49fe68.bg-yellow .divided-columns.carousel-yes:after {\n\t\tbackground-color: #F4B438;\n\t}\n\t#strongminds-divided-columns-block_de2011b8c8a58eeb48df926f8e49fe68.bg-green .divided-columns.carousel-yes:after {\n\t\tbackground-color: #236F77;\n\t}\n\n\n\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-divided-columns-block_de2011b8c8a58eeb48df926f8e49fe68',
                className: 'block-strongminds-divided-columns bg-white divider-color-bg-yellow ',
              },
              contexte,
              etat,
              'why-mental-health-4.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium scroll-interval' },
                contexte,
                etat,
                'why-mental-health-4.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'content-above-columns' },
                  contexte,
                  etat,
                  'why-mental-health-4.1.1.0.0',
                  'div',
                )}
              >
                {!etat.masques.has('why-mental-health-4.1.1.0.0.0') && (
                  <h2 {...proprietes({}, contexte, etat, 'why-mental-health-4.1.1.0.0.0', 'h2')}>
                    <span
                      {...proprietes(
                        { className: 'font-size-50 color-blue' },
                        contexte,
                        etat,
                        'why-mental-health-4.1.1.0.0.0.0',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['why-mental-health-4.1.1.0.0.0.0.0'] ??
                          'Écoute et accompagnement',
                      )}
                    </span>
                  </h2>
                )}
              </div>
              <div
                {...proprietes(
                  { className: 'divided-columns two-columns carousel-no ' },
                  contexte,
                  etat,
                  'why-mental-health-4.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'why-mental-health-4.1.1.0.1.0',
                    'div',
                  )}
                >
                  <img
                    {...proprietes(
                      {
                        fetchpriority: 'high',
                        decoding: 'async',
                        alt: 'Illustration SOS SMB',
                        className: 'alignnone size-full wp-image-613',
                        height: '732',
                        width: '739',
                        src: '@photo',
                        loading: 'lazy',
                      },
                      contexte,
                      etat,
                      'why-mental-health-4.1.1.0.1.0.0',
                      'img',
                    )}
                  />
                  {!etat.masques.has('why-mental-health-4.1.1.0.1.0.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-4.1.1.0.1.0.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-blue' },
                          contexte,
                          etat,
                          'why-mental-health-4.1.1.0.1.0.1.0',
                          'span',
                        )}
                      >
                        <strong
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'why-mental-health-4.1.1.0.1.0.1.0.0',
                            'strong',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-4.1.1.0.1.0.1.0.0.0'] ?? 'Découvrez',
                          )}
                        </strong>
                      </span>
                      {remplacerMarqueSite(
                        etat.textes['why-mental-health-4.1.1.0.1.0.1.1'] ??
                          ' La santé mentale est un droit pour tous et',
                      )}
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'why-mental-health-4.1.1.0.1.1',
                    'div',
                  )}
                >
                  <img
                    {...proprietes(
                      {
                        decoding: 'async',
                        alt: 'Illustration SOS SMB',
                        className: 'alignnone size-full wp-image-614 sm-custom-mobile-crop',
                        height: '732',
                        width: '739',
                        src: '@photo',
                        loading: 'lazy',
                      },
                      contexte,
                      etat,
                      'why-mental-health-4.1.1.0.1.1.0',
                      'img',
                    )}
                  />
                  {!etat.masques.has('why-mental-health-4.1.1.0.1.1.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-4.1.1.0.1.1.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-blue' },
                          contexte,
                          etat,
                          'why-mental-health-4.1.1.0.1.1.1.0',
                          'span',
                        )}
                      >
                        <strong
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'why-mental-health-4.1.1.0.1.1.1.0.0',
                            'strong',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-4.1.1.0.1.1.1.0.0.0'] ?? 'SOS',
                          )}
                        </strong>
                      </span>
                      {remplacerMarqueSite(
                        etat.textes['why-mental-health-4.1.1.0.1.1.1.1'] ??
                          ' Ensemble, nous favorisons des échanges respectueux et accessibles à',
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'why-mental-health-5': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-two-column ',
            id: 'strongminds-two-column-block_5ef40c37de10879075db089d9417d47c',
          },
          contexte,
          etat,
          'why-mental-health-5',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'why-mental-health-5.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'why-mental-health-5.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-two-column-block_5ef40c37de10879075db089d9417d47c {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-two-column-block_5ef40c37de10879075db089d9417d47c',
                className: 'cf block-strongminds-two-column text-and-button    ',
              },
              contexte,
              etat,
              'why-mental-health-5.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container ' },
                contexte,
                etat,
                'why-mental-health-5.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'left-column  scroll-interval' },
                  contexte,
                  etat,
                  'why-mental-health-5.1.1.0.0',
                  'div',
                )}
              >
                <span
                  {...proprietes(
                    { className: 'left-column-content ' },
                    contexte,
                    etat,
                    'why-mental-health-5.1.1.0.0.0',
                    'span',
                  )}
                >
                  {!etat.masques.has('why-mental-health-5.1.1.0.0.0.0') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-5.1.1.0.0.0.0', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['why-mental-health-5.1.1.0.0.0.0.0'] ??
                          'Nos actions associent écoute, prévention, sensibilisation et',
                      )}
                    </p>
                  )}
                </span>
              </div>
              <div
                {...proprietes(
                  { className: 'right-column  scroll-interval' },
                  contexte,
                  etat,
                  'why-mental-health-5.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'right-column-content' },
                    contexte,
                    etat,
                    'why-mental-health-5.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('why-mental-health-5.1.1.0.1.0.0') && (
                    <a
                      {...proprietes(
                        { className: 'button button-green' },
                        contexte,
                        etat,
                        'why-mental-health-5.1.1.0.1.0.0',
                        'a',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['why-mental-health-5.1.1.0.1.0.0.0'] ?? 'En savoir plus',
                      )}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'why-mental-health-6': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-divided-columns ',
            id: 'strongminds-divided-columns-block_7cda26b6f5219e4ae72976872f8f08b3',
          },
          contexte,
          etat,
          'why-mental-health-6',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'why-mental-health-6.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'why-mental-health-6.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-divided-columns-block_7cda26b6f5219e4ae72976872f8f08b3 {\n\t\t\n\t\t\n\t\t\n\t}\n\n\t#strongminds-divided-columns-block_7cda26b6f5219e4ae72976872f8f08b3.bg-white .divided-columns.carousel-yes:after {\n\t\tbackground-color: #fff;\n\t}\n\t#strongminds-divided-columns-block_7cda26b6f5219e4ae72976872f8f08b3.bg-black .divided-columns.carousel-yes:after {\n\t\tbackground-color: #494F56;\n\t}\n\t#strongminds-divided-columns-block_7cda26b6f5219e4ae72976872f8f08b3.bg-blue .divided-columns.carousel-yes:after {\n    background-color: #1E6184;\n\t}\n\t#strongminds-divided-columns-block_7cda26b6f5219e4ae72976872f8f08b3.bg-light-blue .divided-columns.carousel-yes:after {\n\t\tbackground-color: #CDDEEA;\n\t}\n\t#strongminds-divided-columns-block_7cda26b6f5219e4ae72976872f8f08b3.bg-dark-blue .divided-columns.carousel-yes:after {\n\t\tbackground-color: #003E5D;\n\t}\n\t#strongminds-divided-columns-block_7cda26b6f5219e4ae72976872f8f08b3.bg-yellow .divided-columns.carousel-yes:after {\n\t\tbackground-color: #F4B438;\n\t}\n\t#strongminds-divided-columns-block_7cda26b6f5219e4ae72976872f8f08b3.bg-green .divided-columns.carousel-yes:after {\n\t\tbackground-color: #236F77;\n\t}\n\n\n\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-divided-columns-block_7cda26b6f5219e4ae72976872f8f08b3',
                className: 'block-strongminds-divided-columns bg-blue divider-color-bg-yellow ',
              },
              contexte,
              etat,
              'why-mental-health-6.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium scroll-interval' },
                contexte,
                etat,
                'why-mental-health-6.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'content-above-columns' },
                  contexte,
                  etat,
                  'why-mental-health-6.1.1.0.0',
                  'div',
                )}
              >
                {!etat.masques.has('why-mental-health-6.1.1.0.0.0') && (
                  <h2 {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.0.0', 'h2')}>
                    <span
                      {...proprietes(
                        { className: 'color-white font-size-50' },
                        contexte,
                        etat,
                        'why-mental-health-6.1.1.0.0.0.0',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['why-mental-health-6.1.1.0.0.0.0.0'] ??
                          'Formation et ressources',
                      )}
                    </span>
                  </h2>
                )}
              </div>
              <div
                {...proprietes(
                  { className: 'divided-columns eight-columns carousel-no ' },
                  contexte,
                  etat,
                  'why-mental-health-6.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'why-mental-health-6.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.0.0') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.0.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white font-bebas font-size-35' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.0.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.0.0.0.0'] ?? 'Ensemble,',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.0.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.0.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.0.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.0.1.0.0'] ??
                            'SOS SMB accompagne les personnes et',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.0.2') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.0.2', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-25' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.0.2.0',
                          'span',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'yellow-bebas' },
                            contexte,
                            etat,
                            'why-mental-health-6.1.1.0.1.0.2.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-6.1.1.0.1.0.2.0.0.0'] ??
                              'EN SAVOIR PLUS',
                          )}
                        </span>
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'why-mental-health-6.1.1.0.1.1',
                    'div',
                  )}
                >
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.1.0') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.1.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white font-bebas font-size-35' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.1.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.1.0.0.0'] ?? 'La',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.1.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.1.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.1.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.1.1.0.0'] ??
                            'Découvrez les ressources et les possibilités de soutien proposées par l’association.',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.1.2') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.1.2', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-25' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.1.2.0',
                          'span',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'yellow-bebas' },
                            contexte,
                            etat,
                            'why-mental-health-6.1.1.0.1.1.2.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-6.1.1.0.1.1.2.0.0.0'] ??
                              'EN SAVOIR PLUS',
                          )}
                        </span>
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'why-mental-health-6.1.1.0.1.2',
                    'div',
                  )}
                >
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.2.0') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.2.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white font-bebas font-size-35' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.2.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.2.0.0.0'] ?? 'SOS',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.2.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.2.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.2.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.2.1.0.0'] ??
                            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.2.2') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.2.2', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-25' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.2.2.0',
                          'span',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'yellow-bebas' },
                            contexte,
                            etat,
                            'why-mental-health-6.1.1.0.1.2.2.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-6.1.1.0.1.2.2.0.0.0'] ??
                              'EN SAVOIR PLUS',
                          )}
                        </span>
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'why-mental-health-6.1.1.0.1.3',
                    'div',
                  )}
                >
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.3.0') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.3.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white font-bebas font-size-35' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.3.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.3.0.0.0'] ?? 'Découvrez',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.3.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.3.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.3.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.3.1.0.0'] ??
                            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.3.2') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.3.2', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-25' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.3.2.0',
                          'span',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'yellow-bebas' },
                            contexte,
                            etat,
                            'why-mental-health-6.1.1.0.1.3.2.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-6.1.1.0.1.3.2.0.0.0'] ??
                              'EN SAVOIR PLUS',
                          )}
                        </span>
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'why-mental-health-6.1.1.0.1.4',
                    'div',
                  )}
                >
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.4.0') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.4.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white font-bebas font-size-35' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.4.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.4.0.0.0'] ?? 'Nos actions',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.4.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.4.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.4.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.4.1.0.0'] ??
                            'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.4.2') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.4.2', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-25' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.4.2.0',
                          'span',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'yellow-bebas' },
                            contexte,
                            etat,
                            'why-mental-health-6.1.1.0.1.4.2.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-6.1.1.0.1.4.2.0.0.0'] ??
                              'EN SAVOIR PLUS',
                          )}
                        </span>
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'why-mental-health-6.1.1.0.1.5',
                    'div',
                  )}
                >
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.5.0') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.5.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white font-bebas font-size-35' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.5.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.5.0.0.0'] ?? 'Ensemble,',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.5.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.5.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.5.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.5.1.0.0'] ??
                            'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.5.2') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.5.2', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-25' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.5.2.0',
                          'span',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'yellow-bebas' },
                            contexte,
                            etat,
                            'why-mental-health-6.1.1.0.1.5.2.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-6.1.1.0.1.5.2.0.0.0'] ??
                              'EN SAVOIR PLUS',
                          )}
                        </span>
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'why-mental-health-6.1.1.0.1.6',
                    'div',
                  )}
                >
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.6.0') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.6.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white font-bebas font-size-35' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.6.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.6.0.0.0'] ?? 'La santé',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.6.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.6.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.6.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.6.1.0.0'] ??
                            'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.6.2') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.6.2', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-25' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.6.2.0',
                          'span',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'yellow-bebas' },
                            contexte,
                            etat,
                            'why-mental-health-6.1.1.0.1.6.2.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-6.1.1.0.1.6.2.0.0.0'] ??
                              'EN SAVOIR PLUS',
                          )}
                        </span>
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'why-mental-health-6.1.1.0.1.7',
                    'div',
                  )}
                >
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.7.0') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.7.0', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white font-bebas font-size-35' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.7.0.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.7.0.0.0'] ?? 'SOS',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.7.1') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.7.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.7.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['why-mental-health-6.1.1.0.1.7.1.0.0'] ??
                            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention,',
                        )}
                      </span>
                    </p>
                  )}
                  {!etat.masques.has('why-mental-health-6.1.1.0.1.7.2') && (
                    <p {...proprietes({}, contexte, etat, 'why-mental-health-6.1.1.0.1.7.2', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'font-size-25' },
                          contexte,
                          etat,
                          'why-mental-health-6.1.1.0.1.7.2.0',
                          'span',
                        )}
                      >
                        <span
                          {...proprietes(
                            { className: 'yellow-bebas' },
                            contexte,
                            etat,
                            'why-mental-health-6.1.1.0.1.7.2.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['why-mental-health-6.1.1.0.1.7.2.0.0.0'] ??
                              'EN SAVOIR PLUS',
                          )}
                        </span>
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'evidence-2': (contexte, etat) => {
    const TitrePrincipal = contexte.secondaire ? 'h2' : 'h1';
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-divided-columns ',
            id: 'strongminds-divided-columns-block_97bd4c05f1c3942b0fcc77f47c820e86',
          },
          contexte,
          etat,
          'evidence-2',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'evidence-2.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'evidence-2.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-divided-columns-block_97bd4c05f1c3942b0fcc77f47c820e86 {\n\t\t\n\t\t\n\t\t\n\t}\n\n\t#strongminds-divided-columns-block_97bd4c05f1c3942b0fcc77f47c820e86.bg-white .divided-columns.carousel-yes:after {\n\t\tbackground-color: #fff;\n\t}\n\t#strongminds-divided-columns-block_97bd4c05f1c3942b0fcc77f47c820e86.bg-black .divided-columns.carousel-yes:after {\n\t\tbackground-color: #494F56;\n\t}\n\t#strongminds-divided-columns-block_97bd4c05f1c3942b0fcc77f47c820e86.bg-blue .divided-columns.carousel-yes:after {\n    background-color: #1E6184;\n\t}\n\t#strongminds-divided-columns-block_97bd4c05f1c3942b0fcc77f47c820e86.bg-light-blue .divided-columns.carousel-yes:after {\n\t\tbackground-color: #CDDEEA;\n\t}\n\t#strongminds-divided-columns-block_97bd4c05f1c3942b0fcc77f47c820e86.bg-dark-blue .divided-columns.carousel-yes:after {\n\t\tbackground-color: #003E5D;\n\t}\n\t#strongminds-divided-columns-block_97bd4c05f1c3942b0fcc77f47c820e86.bg-yellow .divided-columns.carousel-yes:after {\n\t\tbackground-color: #F4B438;\n\t}\n\t#strongminds-divided-columns-block_97bd4c05f1c3942b0fcc77f47c820e86.bg-green .divided-columns.carousel-yes:after {\n\t\tbackground-color: #236F77;\n\t}\n\n\n\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-divided-columns-block_97bd4c05f1c3942b0fcc77f47c820e86',
                className: 'block-strongminds-divided-columns bg-blue divider-color-bg-white ',
              },
              contexte,
              etat,
              'evidence-2.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium scroll-interval' },
                contexte,
                etat,
                'evidence-2.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'content-above-columns' },
                  contexte,
                  etat,
                  'evidence-2.1.1.0.0',
                  'div',
                )}
              >
                {!etat.masques.has('evidence-2.1.1.0.0.0') && (
                  <p {...proprietes({}, contexte, etat, 'evidence-2.1.1.0.0.0', 'p')}>
                    <span
                      {...proprietes(
                        { className: 'weight-bold' },
                        contexte,
                        etat,
                        'evidence-2.1.1.0.0.0.0',
                        'span',
                      )}
                    >
                      <strong
                        {...proprietes({}, contexte, etat, 'evidence-2.1.1.0.0.0.0.0', 'strong')}
                      >
                        <span
                          {...proprietes(
                            { className: 'color-white font-size-70' },
                            contexte,
                            etat,
                            'evidence-2.1.1.0.0.0.0.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['evidence-2.1.1.0.0.0.0.0.0.0'] ?? 'Nos ',
                          )}
                          <span
                            {...proprietes(
                              { className: 'text-underline' },
                              contexte,
                              etat,
                              'evidence-2.1.1.0.0.0.0.0.0.1',
                              'span',
                            )}
                          >
                            {remplacerMarqueSite(
                              etat.textes['evidence-2.1.1.0.0.0.0.0.0.1.0'] ?? 'La',
                            )}
                          </span>
                        </span>
                      </strong>
                    </span>
                  </p>
                )}
              </div>
              <div
                {...proprietes(
                  { className: 'divided-columns three-columns carousel-no ' },
                  contexte,
                  etat,
                  'evidence-2.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'evidence-2.1.1.0.1.0',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      {
                        className: 'column-header',
                        style: 'height: 200px; \n\t\t\t\t\t\t\t\t\t\t',
                      },
                      contexte,
                      etat,
                      'evidence-2.1.1.0.1.0.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('evidence-2.1.1.0.1.0.0.0') && (
                      <TitrePrincipal
                        {...proprietes({}, contexte, etat, 'evidence-2.1.1.0.1.0.0.0', 'h1')}
                      >
                        <strong
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'evidence-2.1.1.0.1.0.0.0.0',
                            'strong',
                          )}
                        >
                          <span
                            {...proprietes(
                              { className: 'font-size-70 color-yellow' },
                              contexte,
                              etat,
                              'evidence-2.1.1.0.1.0.0.0.0.0',
                              'span',
                            )}
                          >
                            <span
                              {...proprietes(
                                { className: 'color-white' },
                                contexte,
                                etat,
                                'evidence-2.1.1.0.1.0.0.0.0.0.0',
                                'span',
                              )}
                            >
                              {remplacerMarqueSite(
                                etat.textes['evidence-2.1.1.0.1.0.0.0.0.0.0.0'] ?? 'Ressources',
                              )}
                            </span>
                            <br
                              {...proprietes(
                                {},
                                contexte,
                                etat,
                                'evidence-2.1.1.0.1.0.0.0.0.0.1',
                                'br',
                              )}
                            />
                            {remplacerMarqueSite(
                              etat.textes['evidence-2.1.1.0.1.0.0.0.0.0.2'] ?? '\n',
                            )}
                          </span>
                        </strong>
                        <span
                          {...proprietes(
                            { className: 'color-white color-yellow' },
                            contexte,
                            etat,
                            'evidence-2.1.1.0.1.0.0.0.1',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['evidence-2.1.1.0.1.0.0.0.1.0'] ?? 'Ressources',
                          )}
                        </span>
                      </TitrePrincipal>
                    )}
                  </div>
                  {!etat.masques.has('evidence-2.1.1.0.1.0.1') && (
                    <p {...proprietes({}, contexte, etat, 'evidence-2.1.1.0.1.0.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white' },
                          contexte,
                          etat,
                          'evidence-2.1.1.0.1.0.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['evidence-2.1.1.0.1.0.1.0.0'] ?? 'SOS SMB',
                        )}
                        <br
                          {...proprietes({}, contexte, etat, 'evidence-2.1.1.0.1.0.1.0.1', 'br')}
                        />
                        {remplacerMarqueSite(
                          etat.textes['evidence-2.1.1.0.1.0.1.0.2'] ?? '\nNos actions associent',
                        )}
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'evidence-2.1.1.0.1.1',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      {
                        className: 'column-header',
                        style: 'height: 200px; \n\t\t\t\t\t\t\t\t\t\t',
                      },
                      contexte,
                      etat,
                      'evidence-2.1.1.0.1.1.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('evidence-2.1.1.0.1.1.0.0') && (
                      <TitrePrincipal
                        {...proprietes({}, contexte, etat, 'evidence-2.1.1.0.1.1.0.0', 'h1')}
                      >
                        <strong
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'evidence-2.1.1.0.1.1.0.0.0',
                            'strong',
                          )}
                        >
                          <span
                            {...proprietes(
                              { className: 'font-size-70 color-yellow' },
                              contexte,
                              etat,
                              'evidence-2.1.1.0.1.1.0.0.0.0',
                              'span',
                            )}
                          >
                            <span
                              {...proprietes(
                                { style: 'color: #ffffff' },
                                contexte,
                                etat,
                                'evidence-2.1.1.0.1.1.0.0.0.0.0',
                                'span',
                              )}
                            >
                              <span
                                {...proprietes(
                                  {},
                                  contexte,
                                  etat,
                                  'evidence-2.1.1.0.1.1.0.0.0.0.0.0',
                                  'span',
                                )}
                              >
                                {remplacerMarqueSite(
                                  etat.textes['evidence-2.1.1.0.1.1.0.0.0.0.0.0.0'] ?? 'Ressources',
                                )}
                              </span>
                            </span>
                          </span>
                        </strong>
                      </TitrePrincipal>
                    )}
                  </div>
                  {!etat.masques.has('evidence-2.1.1.0.1.1.1') && (
                    <p {...proprietes({}, contexte, etat, 'evidence-2.1.1.0.1.1.1', 'p')}>
                      <span
                        {...proprietes(
                          { className: 'color-white' },
                          contexte,
                          etat,
                          'evidence-2.1.1.0.1.1.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['evidence-2.1.1.0.1.1.1.0.0'] ??
                            'Découvrez les ressources et les possibilités de soutien',
                        )}
                      </span>
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'evidence-2.1.1.0.1.2',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      {
                        className: 'column-header',
                        style:
                          'height: 200px; \n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\tbackground-image: url("__VISUEL__");\n\t\t\t\t\t\t\t\t\t\t',
                      },
                      contexte,
                      etat,
                      'evidence-2.1.1.0.1.2.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('evidence-2.1.1.0.1.2.0.0') && (
                      <p {...proprietes({}, contexte, etat, 'evidence-2.1.1.0.1.2.0.0', 'p')}>
                        <strong
                          {...proprietes(
                            {},
                            contexte,
                            etat,
                            'evidence-2.1.1.0.1.2.0.0.0',
                            'strong',
                          )}
                        >
                          <span
                            {...proprietes(
                              { className: 'color-white font-size-70' },
                              contexte,
                              etat,
                              'evidence-2.1.1.0.1.2.0.0.0.0',
                              'span',
                            )}
                          >
                            {remplacerMarqueSite(
                              etat.textes['evidence-2.1.1.0.1.2.0.0.0.0.0'] ?? 'Ensemble,',
                            )}
                          </span>
                        </strong>
                      </p>
                    )}
                  </div>
                  {!etat.masques.has('evidence-2.1.1.0.1.2.1') && (
                    <p {...proprietes({}, contexte, etat, 'evidence-2.1.1.0.1.2.1', 'p')}>
                      <span
                        {...proprietes(
                          { style: 'color: #ffffff' },
                          contexte,
                          etat,
                          'evidence-2.1.1.0.1.2.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['evidence-2.1.1.0.1.2.1.0.0'] ??
                            'SOS SMB accompagne les personnes et les communautés dans',
                        )}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'multimedia-1': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-multimedia ',
            id: 'strongminds-multimedia-block_0b1fe587042e1d24caad616b56ba87d4',
          },
          contexte,
          etat,
          'multimedia-1',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'multimedia-1.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'multimedia-1.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-multimedia-block_0b1fe587042e1d24caad616b56ba87d4 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-multimedia-block_0b1fe587042e1d24caad616b56ba87d4',
                className: 'block-strongminds-multimedia',
              },
              contexte,
              etat,
              'multimedia-1.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium' },
                contexte,
                etat,
                'multimedia-1.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'multimedia-container' },
                  contexte,
                  etat,
                  'multimedia-1.1.1.0.0',
                  'div',
                )}
              >
                {contexte.slots?.['galerie'] ?? null}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'donate-0': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-hero ',
            id: 'strongminds-hero-block_9387ea75f0f67e96c98d3744e4d8169b',
          },
          contexte,
          etat,
          'donate-0',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'donate-0.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'donate-0.1', 'div')}>
          <style>
            {cssLocal(
              '\n    #strongminds-hero-block_9387ea75f0f67e96c98d3744e4d8169b {\n        background-image: url("__VISUEL__");\n        background-size: cover;\n        background-position: center center;\n    }\n\n    ',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-hero-block_9387ea75f0f67e96c98d3744e4d8169b',
                className:
                  'block-strongminds-hero text-left background-position-top-right height-fixed',
              },
              contexte,
              etat,
              'donate-0.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium scroll-2' },
                contexte,
                etat,
                'donate-0.1.1.0',
                'div',
              )}
            >
              <span
                {...proprietes(
                  { className: 'main-text' },
                  contexte,
                  etat,
                  'donate-0.1.1.0.0',
                  'span',
                )}
              >
                {!etat.masques.has('donate-0.1.1.0.0.0') && (
                  <h2 {...proprietes({}, contexte, etat, 'donate-0.1.1.0.0.0', 'h2')}>
                    <span
                      {...proprietes(
                        { className: 'color-white font-size-70' },
                        contexte,
                        etat,
                        'donate-0.1.1.0.0.0.0',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['donate-0.1.1.0.0.0.0.0'] ?? 'Notre mission',
                      )}
                    </span>
                  </h2>
                )}
                {!etat.masques.has('donate-0.1.1.0.0.1') && (
                  <p {...proprietes({}, contexte, etat, 'donate-0.1.1.0.0.1', 'p')}>
                    <span
                      {...proprietes(
                        { className: 'color-white font-size-25' },
                        contexte,
                        etat,
                        'donate-0.1.1.0.0.1.0',
                        'span',
                      )}
                    >
                      <strong
                        {...proprietes({}, contexte, etat, 'donate-0.1.1.0.0.1.0.0', 'strong')}
                      >
                        {remplacerMarqueSite(
                          etat.textes['donate-0.1.1.0.0.1.0.0.0'] ??
                            'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention,',
                        )}
                      </strong>
                    </span>
                  </p>
                )}
              </span>
            </div>
            <div
              {...proprietes(
                { className: 'hero-gradient-wrap' },
                contexte,
                etat,
                'donate-0.1.1.1',
                'div',
              )}
            ></div>
          </div>
        </div>
      </section>
    );
  },
  'donate-1': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-two-column ',
            id: 'strongminds-two-column-block_26b967754209cdafd25546db79de1399',
          },
          contexte,
          etat,
          'donate-1',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'donate-1.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'donate-1.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-two-column-block_26b967754209cdafd25546db79de1399 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-two-column-block_26b967754209cdafd25546db79de1399',
                className: 'cf block-strongminds-two-column text-and-button    ',
              },
              contexte,
              etat,
              'donate-1.1.1',
              'div',
            )}
          >
            <div
              {...proprietes({ className: 'container ' }, contexte, etat, 'donate-1.1.1.0', 'div')}
            >
              <div
                {...proprietes(
                  { className: 'left-column  scroll-interval' },
                  contexte,
                  etat,
                  'donate-1.1.1.0.0',
                  'div',
                )}
              >
                <span
                  {...proprietes(
                    { className: 'left-column-content ' },
                    contexte,
                    etat,
                    'donate-1.1.1.0.0.0',
                    'span',
                  )}
                >
                  {!etat.masques.has('donate-1.1.1.0.0.0.0') && (
                    <p {...proprietes({}, contexte, etat, 'donate-1.1.1.0.0.0.0', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['donate-1.1.1.0.0.0.0.0'] ??
                          'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions',
                      )}
                    </p>
                  )}
                </span>
              </div>
              <div
                {...proprietes(
                  { className: 'right-column  scroll-interval' },
                  contexte,
                  etat,
                  'donate-1.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'right-column-content' },
                    contexte,
                    etat,
                    'donate-1.1.1.0.1.0',
                    'div',
                  )}
                >
                  {!etat.masques.has('donate-1.1.1.0.1.0.0') && (
                    <a
                      {...proprietes(
                        { className: 'button button-green' },
                        contexte,
                        etat,
                        'donate-1.1.1.0.1.0.0',
                        'a',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['donate-1.1.1.0.1.0.0.0'] ?? 'En savoir plus',
                      )}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'donate-2': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-two-column ',
            id: 'strongminds-two-column-block_b962998f48e65dbc6cb4c61310cef896',
          },
          contexte,
          etat,
          'donate-2',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'donate-2.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'donate-2.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-two-column-block_b962998f48e65dbc6cb4c61310cef896 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-two-column-block_b962998f48e65dbc6cb4c61310cef896',
                className: 'cf block-strongminds-two-column paycheck-donation two-even-columns    ',
              },
              contexte,
              etat,
              'donate-2.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium' },
                contexte,
                etat,
                'donate-2.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'left-column  scroll-interval' },
                  contexte,
                  etat,
                  'donate-2.1.1.0.0',
                  'div',
                )}
              >
                <span
                  {...proprietes(
                    { className: 'left-column-content ' },
                    contexte,
                    etat,
                    'donate-2.1.1.0.0.0',
                    'span',
                  )}
                >
                  {!etat.masques.has('donate-2.1.1.0.0.0.0') && (
                    <h2 {...proprietes({}, contexte, etat, 'donate-2.1.1.0.0.0.0', 'h2')}>
                      {remplacerMarqueSite(
                        etat.textes['donate-2.1.1.0.0.0.0.0'] ?? 'Formation et ressources',
                      )}
                    </h2>
                  )}
                  {!etat.masques.has('donate-2.1.1.0.0.0.1') && (
                    <p {...proprietes({}, contexte, etat, 'donate-2.1.1.0.0.0.1', 'p')}>
                      <span
                        {...proprietes(
                          { style: 'font-size:22px;' },
                          contexte,
                          etat,
                          'donate-2.1.1.0.0.0.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['donate-2.1.1.0.0.0.1.0.0'] ??
                            'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux',
                        )}
                      </span>
                    </p>
                  )}
                </span>
              </div>
              <div
                {...proprietes(
                  { className: 'right-column  scroll-interval' },
                  contexte,
                  etat,
                  'donate-2.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'right-column-content' },
                    contexte,
                    etat,
                    'donate-2.1.1.0.1.0',
                    'div',
                  )}
                >
                  {contexte.slots?.['don'] ?? null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'donate-3': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_65866fced23525439a95a4ac21ca7986',
          },
          contexte,
          etat,
          'donate-3',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'donate-3.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'donate-3.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_65866fced23525439a95a4ac21ca7986 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_65866fced23525439a95a4ac21ca7986',
                className: 'block-strongminds-single-column bg-yellow column-padding-regular',
              },
              contexte,
              etat,
              'donate-3.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small container-medium scroll-interval' },
                contexte,
                etat,
                'donate-3.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('donate-3.1.1.0.0') && (
                <p {...proprietes({}, contexte, etat, 'donate-3.1.1.0.0', 'p')}>
                  <span
                    {...proprietes(
                      {
                        className: 'font-size-24 font-size-25',
                        style: 'line-height: 1.4em;color: #333333',
                      },
                      contexte,
                      etat,
                      'donate-3.1.1.0.0.0',
                      'span',
                    )}
                  >
                    <strong {...proprietes({}, contexte, etat, 'donate-3.1.1.0.0.0.0', 'strong')}>
                      {remplacerMarqueSite(
                        etat.textes['donate-3.1.1.0.0.0.0.0'] ??
                          'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne ',
                      )}
                      <span {...proprietes({}, contexte, etat, 'donate-3.1.1.0.0.0.0.1', 'span')}>
                        {remplacerMarqueSite(
                          etat.textes['donate-3.1.1.0.0.0.0.1.0'] ?? 'Découvrir',
                        )}
                      </span>
                      {remplacerMarqueSite(
                        etat.textes['donate-3.1.1.0.0.0.0.2'] ?? ' La santé mentale est un droit',
                      )}
                    </strong>
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  },
  'donate-4': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_9fe4aac87ec273865607d592f115913b',
          },
          contexte,
          etat,
          'donate-4',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'donate-4.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'donate-4.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_9fe4aac87ec273865607d592f115913b {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_9fe4aac87ec273865607d592f115913b',
                className: 'block-strongminds-single-column bg-blue column-padding-regular',
              },
              contexte,
              etat,
              'donate-4.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small container-medium scroll-interval' },
                contexte,
                etat,
                'donate-4.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('donate-4.1.1.0.0') && (
                <h3 {...proprietes({}, contexte, etat, 'donate-4.1.1.0.0', 'h3')}>
                  <span
                    {...proprietes(
                      { className: 'color-white font-bebas font-size-35' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.0.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['donate-4.1.1.0.0.0.0'] ?? 'Formation et ressources',
                    )}
                  </span>
                </h3>
              )}
              {!etat.masques.has('donate-4.1.1.0.1') && (
                <p {...proprietes({}, contexte, etat, 'donate-4.1.1.0.1', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.1.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['donate-4.1.1.0.1.0.0'] ??
                        'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons',
                    )}
                  </span>
                </p>
              )}
              <p {...proprietes({}, contexte, etat, 'donate-4.1.1.0.2', 'p')}></p>
              {!etat.masques.has('donate-4.1.1.0.3') && (
                <h3 {...proprietes({}, contexte, etat, 'donate-4.1.1.0.3', 'h3')}>
                  <span
                    {...proprietes(
                      { className: 'color-white font-size-35 font-bebas' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.3.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(etat.textes['donate-4.1.1.0.3.0.0'] ?? 'Notre mission')}
                  </span>
                </h3>
              )}
              {!etat.masques.has('donate-4.1.1.0.4') && (
                <p {...proprietes({}, contexte, etat, 'donate-4.1.1.0.4', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.4.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['donate-4.1.1.0.4.0.0'] ??
                        'Nos actions associent écoute, prévention, sensibilisation et formation. Nos ',
                    )}
                    <span {...proprietes({}, contexte, etat, 'donate-4.1.1.0.4.0.1', 'span')}>
                      {remplacerMarqueSite(etat.textes['donate-4.1.1.0.4.0.1.0'] ?? 'Découvrir')}
                    </span>
                    {remplacerMarqueSite(
                      etat.textes['donate-4.1.1.0.4.0.2'] ?? ' Découvrez les ressources et',
                    )}
                  </span>
                </p>
              )}
              <p {...proprietes({}, contexte, etat, 'donate-4.1.1.0.5', 'p')}></p>
              {!etat.masques.has('donate-4.1.1.0.6') && (
                <h3 {...proprietes({}, contexte, etat, 'donate-4.1.1.0.6', 'h3')}>
                  <span
                    {...proprietes(
                      { className: 'color-white font-size-35 font-bebas' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.6.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(etat.textes['donate-4.1.1.0.6.0.0'] ?? 'Agir ensemble')}
                  </span>
                </h3>
              )}
              <ul {...proprietes({}, contexte, etat, 'donate-4.1.1.0.7', 'ul')}>
                {!etat.masques.has('donate-4.1.1.0.7.0') && (
                  <li {...proprietes({}, contexte, etat, 'donate-4.1.1.0.7.0', 'li')}>
                    <span
                      {...proprietes(
                        { className: 'font-glacial font-size-20' },
                        contexte,
                        etat,
                        'donate-4.1.1.0.7.0.0',
                        'span',
                      )}
                    >
                      <span {...proprietes({}, contexte, etat, 'donate-4.1.1.0.7.0.0.0', 'span')}>
                        {remplacerMarqueSite(
                          etat.textes['donate-4.1.1.0.7.0.0.0.0'] ?? 'Découvrir',
                        )}
                      </span>
                    </span>
                  </li>
                )}
                {!etat.masques.has('donate-4.1.1.0.7.1') && (
                  <li {...proprietes({}, contexte, etat, 'donate-4.1.1.0.7.1', 'li')}>
                    <span
                      {...proprietes(
                        { className: 'font-size-20' },
                        contexte,
                        etat,
                        'donate-4.1.1.0.7.1.0',
                        'span',
                      )}
                    >
                      <span {...proprietes({}, contexte, etat, 'donate-4.1.1.0.7.1.0.0', 'span')}>
                        {remplacerMarqueSite(
                          etat.textes['donate-4.1.1.0.7.1.0.0.0'] ?? 'Nous contacter',
                        )}
                      </span>
                    </span>
                  </li>
                )}
                {!etat.masques.has('donate-4.1.1.0.7.2') && (
                  <li {...proprietes({}, contexte, etat, 'donate-4.1.1.0.7.2', 'li')}>
                    <span
                      {...proprietes(
                        { className: 'font-size-20' },
                        contexte,
                        etat,
                        'donate-4.1.1.0.7.2.0',
                        'span',
                      )}
                    >
                      <span {...proprietes({}, contexte, etat, 'donate-4.1.1.0.7.2.0.0', 'span')}>
                        {remplacerMarqueSite(
                          etat.textes['donate-4.1.1.0.7.2.0.0.0'] ?? 'En savoir plus',
                        )}
                      </span>
                    </span>
                  </li>
                )}
                {!etat.masques.has('donate-4.1.1.0.7.3') && (
                  <li {...proprietes({}, contexte, etat, 'donate-4.1.1.0.7.3', 'li')}>
                    <span
                      {...proprietes(
                        { className: 'font-size-20' },
                        contexte,
                        etat,
                        'donate-4.1.1.0.7.3.0',
                        'span',
                      )}
                    >
                      <span {...proprietes({}, contexte, etat, 'donate-4.1.1.0.7.3.0.0', 'span')}>
                        {remplacerMarqueSite(
                          etat.textes['donate-4.1.1.0.7.3.0.0.0'] ?? 'Découvrir',
                        )}
                      </span>
                    </span>
                  </li>
                )}
                {!etat.masques.has('donate-4.1.1.0.7.4') && (
                  <li {...proprietes({}, contexte, etat, 'donate-4.1.1.0.7.4', 'li')}>
                    <span
                      {...proprietes(
                        { className: 'font-size-20' },
                        contexte,
                        etat,
                        'donate-4.1.1.0.7.4.0',
                        'span',
                      )}
                    >
                      <span {...proprietes({}, contexte, etat, 'donate-4.1.1.0.7.4.0.0', 'span')}>
                        {remplacerMarqueSite(
                          etat.textes['donate-4.1.1.0.7.4.0.0.0'] ?? 'Nous contacter',
                        )}
                      </span>
                    </span>
                  </li>
                )}
              </ul>
              <p {...proprietes({}, contexte, etat, 'donate-4.1.1.0.8', 'p')}></p>
              {!etat.masques.has('donate-4.1.1.0.9') && (
                <h3 {...proprietes({}, contexte, etat, 'donate-4.1.1.0.9', 'h3')}>
                  <span
                    {...proprietes(
                      { className: 'color-white font-size-35 font-bebas' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.9.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(etat.textes['donate-4.1.1.0.9.0.0'] ?? 'Notre mission')}
                  </span>
                </h3>
              )}
              {!etat.masques.has('donate-4.1.1.0.10') && (
                <p {...proprietes({}, contexte, etat, 'donate-4.1.1.0.10', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.10.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['donate-4.1.1.0.10.0.0'] ??
                        'Nos actions associent écoute, prévention,',
                    )}
                  </span>
                  <br {...proprietes({}, contexte, etat, 'donate-4.1.1.0.10.1', 'br')} />
                  {remplacerMarqueSite(etat.textes['donate-4.1.1.0.10.2'] ?? '\n')}
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.10.3',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(etat.textes['donate-4.1.1.0.10.3.0'] ?? 'La')}
                  </span>
                  <br {...proprietes({}, contexte, etat, 'donate-4.1.1.0.10.4', 'br')} />
                  {remplacerMarqueSite(etat.textes['donate-4.1.1.0.10.5'] ?? '\n')}
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.10.6',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['donate-4.1.1.0.10.6.0'] ?? 'Découvrez les ressources et les',
                    )}
                  </span>
                  <br {...proprietes({}, contexte, etat, 'donate-4.1.1.0.10.7', 'br')} />
                  {remplacerMarqueSite(etat.textes['donate-4.1.1.0.10.8'] ?? '\n')}
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.10.9',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['donate-4.1.1.0.10.9.0'] ?? 'Ensemble, nous favorisons des',
                    )}
                  </span>
                </p>
              )}
              <p {...proprietes({}, contexte, etat, 'donate-4.1.1.0.11', 'p')}></p>
              {!etat.masques.has('donate-4.1.1.0.12') && (
                <h3 {...proprietes({}, contexte, etat, 'donate-4.1.1.0.12', 'h3')}>
                  <span
                    {...proprietes(
                      { className: 'color-white font-size-35 font-bebas' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.12.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(etat.textes['donate-4.1.1.0.12.0.0'] ?? 'Notre mission')}
                  </span>
                </h3>
              )}
              {!etat.masques.has('donate-4.1.1.0.13') && (
                <p {...proprietes({}, contexte, etat, 'donate-4.1.1.0.13', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.13.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['donate-4.1.1.0.13.0.0'] ??
                        'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute,',
                    )}
                  </span>
                </p>
              )}
              <p {...proprietes({}, contexte, etat, 'donate-4.1.1.0.14', 'p')}></p>
              {!etat.masques.has('donate-4.1.1.0.15') && (
                <h3 {...proprietes({}, contexte, etat, 'donate-4.1.1.0.15', 'h3')}>
                  <span
                    {...proprietes(
                      { className: 'color-white font-bebas font-size-35' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.15.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['donate-4.1.1.0.15.0.0'] ?? 'Prévention et sensibilisation',
                    )}
                  </span>
                </h3>
              )}
              {!etat.masques.has('donate-4.1.1.0.16') && (
                <p {...proprietes({}, contexte, etat, 'donate-4.1.1.0.16', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.16.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['donate-4.1.1.0.16.0.0'] ?? 'Découvrez les ressources et les ',
                    )}
                    <span {...proprietes({}, contexte, etat, 'donate-4.1.1.0.16.0.1', 'span')}>
                      {remplacerMarqueSite(
                        etat.textes['donate-4.1.1.0.16.0.1.0'] ?? 'En savoir plus',
                      )}
                    </span>
                    {remplacerMarqueSite(
                      etat.textes['donate-4.1.1.0.16.0.2'] ?? ' SOS SMB accompagne les',
                    )}
                  </span>
                </p>
              )}
              {!etat.masques.has('donate-4.1.1.0.17') && (
                <p {...proprietes({}, contexte, etat, 'donate-4.1.1.0.17', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'color-white' },
                      contexte,
                      etat,
                      'donate-4.1.1.0.17.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['donate-4.1.1.0.17.0.0'] ??
                        'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et ',
                    )}
                    <span {...proprietes({}, contexte, etat, 'donate-4.1.1.0.17.0.1', 'span')}>
                      {remplacerMarqueSite(
                        etat.textes['donate-4.1.1.0.17.0.1.0'] ?? 'En savoir plus',
                      )}
                    </span>
                    {remplacerMarqueSite(etat.textes['donate-4.1.1.0.17.0.2'] ?? 'Découvrez')}
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  },
  'donate-6': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_4181c9a90a65e8f9b08f811512c5c2b0',
          },
          contexte,
          etat,
          'donate-6',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'donate-6.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'donate-6.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_4181c9a90a65e8f9b08f811512c5c2b0 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_4181c9a90a65e8f9b08f811512c5c2b0',
                className: 'block-strongminds-single-column bg-light-blue column-padding-small',
              },
              contexte,
              etat,
              'donate-6.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small container-small scroll-interval' },
                contexte,
                etat,
                'donate-6.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('donate-6.1.1.0.0') && (
                <p {...proprietes({}, contexte, etat, 'donate-6.1.1.0.0', 'p')}>
                  <span
                    {...proprietes(
                      { className: 'font-size-18' },
                      contexte,
                      etat,
                      'donate-6.1.1.0.0.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['donate-6.1.1.0.0.0.0'] ??
                        'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des ',
                    )}
                    <span {...proprietes({}, contexte, etat, 'donate-6.1.1.0.0.0.1', 'span')}>
                      {remplacerMarqueSite(
                        etat.textes['donate-6.1.1.0.0.0.1.0'] ?? 'En savoir plus',
                      )}
                    </span>
                    {remplacerMarqueSite(
                      etat.textes['donate-6.1.1.0.0.0.2'] ??
                        'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions',
                    )}
                  </span>
                </p>
              )}
              {!etat.masques.has('donate-6.1.1.0.1') && (
                <p {...proprietes({}, contexte, etat, 'donate-6.1.1.0.1', 'p')}>
                  <strong {...proprietes({}, contexte, etat, 'donate-6.1.1.0.1.0', 'strong')}>
                    <span {...proprietes({}, contexte, etat, 'donate-6.1.1.0.1.0.0', 'span')}>
                      {remplacerMarqueSite(
                        etat.textes['donate-6.1.1.0.1.0.0.0'] ?? 'Nous contacter',
                      )}
                    </span>
                  </strong>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  },
  'contact-0': (contexte, etat) => {
    const TitrePrincipal = contexte.secondaire ? 'h2' : 'h1';
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_5a75475b8701443ea91f25fbda510168',
          },
          contexte,
          etat,
          'contact-0',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'contact-0.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'contact-0.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_5a75475b8701443ea91f25fbda510168 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_5a75475b8701443ea91f25fbda510168',
                className: 'block-strongminds-single-column bg-light-blue column-padding-small',
              },
              contexte,
              etat,
              'contact-0.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small  scroll-interval' },
                contexte,
                etat,
                'contact-0.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('contact-0.1.1.0.0') && (
                <TitrePrincipal {...proprietes({}, contexte, etat, 'contact-0.1.1.0.0', 'h1')}>
                  <span
                    {...proprietes(
                      { className: 'font-size-70 color-dark-blue' },
                      contexte,
                      etat,
                      'contact-0.1.1.0.0.0',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(etat.textes['contact-0.1.1.0.0.0.0'] ?? 'Contact')}
                  </span>
                </TitrePrincipal>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  },
  'contact-1': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_cfb0131610f5007cdfd2ddb22880eb39',
          },
          contexte,
          etat,
          'contact-1',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'contact-1.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'contact-1.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_cfb0131610f5007cdfd2ddb22880eb39 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_cfb0131610f5007cdfd2ddb22880eb39',
                className: 'block-strongminds-single-column bg-white column-padding-small',
              },
              contexte,
              etat,
              'contact-1.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small  scroll-interval' },
                contexte,
                etat,
                'contact-1.1.1.0',
                'div',
              )}
            >
              {contexte.slots?.['contact'] ?? null}
            </div>
          </div>
        </div>
      </section>
    );
  },
  'contact-2': (contexte, etat) => {
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-divided-columns ',
            id: 'strongminds-divided-columns-block_8128db5d96f455a46f064a110f47fc54',
          },
          contexte,
          etat,
          'contact-2',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'contact-2.0',
            'div',
          )}
        ></div>
        <div {...proprietes({ className: 'cls-inner' }, contexte, etat, 'contact-2.1', 'div')}>
          <style>
            {cssLocal(
              '\n\t#strongminds-divided-columns-block_8128db5d96f455a46f064a110f47fc54 {\n\t\t\n\t\t\n\t\t\n\t}\n\n\t#strongminds-divided-columns-block_8128db5d96f455a46f064a110f47fc54.bg-white .divided-columns.carousel-yes:after {\n\t\tbackground-color: #fff;\n\t}\n\t#strongminds-divided-columns-block_8128db5d96f455a46f064a110f47fc54.bg-black .divided-columns.carousel-yes:after {\n\t\tbackground-color: #494F56;\n\t}\n\t#strongminds-divided-columns-block_8128db5d96f455a46f064a110f47fc54.bg-blue .divided-columns.carousel-yes:after {\n    background-color: #1E6184;\n\t}\n\t#strongminds-divided-columns-block_8128db5d96f455a46f064a110f47fc54.bg-light-blue .divided-columns.carousel-yes:after {\n\t\tbackground-color: #CDDEEA;\n\t}\n\t#strongminds-divided-columns-block_8128db5d96f455a46f064a110f47fc54.bg-dark-blue .divided-columns.carousel-yes:after {\n\t\tbackground-color: #003E5D;\n\t}\n\t#strongminds-divided-columns-block_8128db5d96f455a46f064a110f47fc54.bg-yellow .divided-columns.carousel-yes:after {\n\t\tbackground-color: #F4B438;\n\t}\n\t#strongminds-divided-columns-block_8128db5d96f455a46f064a110f47fc54.bg-green .divided-columns.carousel-yes:after {\n\t\tbackground-color: #236F77;\n\t}\n\n\n\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-divided-columns-block_8128db5d96f455a46f064a110f47fc54',
                className: 'block-strongminds-divided-columns bg-white divider-color-bg-yellow ',
              },
              contexte,
              etat,
              'contact-2.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-medium scroll-interval' },
                contexte,
                etat,
                'contact-2.1.1.0',
                'div',
              )}
            >
              <div
                {...proprietes(
                  { className: 'content-above-columns' },
                  contexte,
                  etat,
                  'contact-2.1.1.0.0',
                  'div',
                )}
              >
                {!etat.masques.has('contact-2.1.1.0.0.0') && (
                  <h2
                    {...proprietes(
                      { style: 'text-align: center' },
                      contexte,
                      etat,
                      'contact-2.1.1.0.0.0',
                      'h2',
                    )}
                  >
                    <span
                      {...proprietes(
                        { className: 'color-blue' },
                        contexte,
                        etat,
                        'contact-2.1.1.0.0.0.0',
                        'span',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['contact-2.1.1.0.0.0.0.0'] ?? 'Agir ensemble',
                      )}
                    </span>
                  </h2>
                )}
              </div>
              <div
                {...proprietes(
                  { className: 'divided-columns four-columns carousel-no ' },
                  contexte,
                  etat,
                  'contact-2.1.1.0.1',
                  'div',
                )}
              >
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'contact-2.1.1.0.1.0',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      { className: 'column-header' },
                      contexte,
                      etat,
                      'contact-2.1.1.0.1.0.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('contact-2.1.1.0.1.0.0.0') && (
                      <h3 {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.0.0.0', 'h3')}>
                        <span
                          {...proprietes(
                            { className: 'color-yellow' },
                            contexte,
                            etat,
                            'contact-2.1.1.0.1.0.0.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['contact-2.1.1.0.1.0.0.0.0.0'] ?? 'Notre mission',
                          )}
                        </span>
                      </h3>
                    )}
                  </div>
                  {!etat.masques.has('contact-2.1.1.0.1.0.1') && (
                    <p {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.0.1', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['contact-2.1.1.0.1.0.1.0'] ??
                          'Nos actions associent écoute, prévention,',
                      )}
                      <br {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.0.1.1', 'br')} />
                      {remplacerMarqueSite(etat.textes['contact-2.1.1.0.1.0.1.2'] ?? '\nLa santé')}
                      <br {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.0.1.3', 'br')} />
                      {remplacerMarqueSite(
                        etat.textes['contact-2.1.1.0.1.0.1.4'] ?? '\nDécouvrez les',
                      )}
                    </p>
                  )}
                  {!etat.masques.has('contact-2.1.1.0.1.0.2') && (
                    <p {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.0.2', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['contact-2.1.1.0.1.0.2.0'] ?? 'Ensemble, nous favorisons',
                      )}
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'contact-2.1.1.0.1.1',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      { className: 'column-header' },
                      contexte,
                      etat,
                      'contact-2.1.1.0.1.1.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('contact-2.1.1.0.1.1.0.0') && (
                      <h3 {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.1.0.0', 'h3')}>
                        <span
                          {...proprietes(
                            { className: 'color-yellow' },
                            contexte,
                            etat,
                            'contact-2.1.1.0.1.1.0.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['contact-2.1.1.0.1.1.0.0.0.0'] ?? 'Notre mission',
                          )}
                        </span>
                      </h3>
                    )}
                  </div>
                  {!etat.masques.has('contact-2.1.1.0.1.1.1') && (
                    <p {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.1.1', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['contact-2.1.1.0.1.1.1.0'] ??
                          'Nos actions associent écoute, prévention, sensibilisation',
                      )}
                      <br {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.1.1.1', 'br')} />
                      {remplacerMarqueSite(
                        etat.textes['contact-2.1.1.0.1.1.1.2'] ?? '\nLa santé mentale est un',
                      )}
                    </p>
                  )}
                  {!etat.masques.has('contact-2.1.1.0.1.1.2') && (
                    <p {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.1.2', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['contact-2.1.1.0.1.1.2.0'] ??
                          'Découvrez les ressources et les possibilités de',
                      )}
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'contact-2.1.1.0.1.2',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      { className: 'column-header' },
                      contexte,
                      etat,
                      'contact-2.1.1.0.1.2.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('contact-2.1.1.0.1.2.0.0') && (
                      <h3 {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.2.0.0', 'h3')}>
                        <span
                          {...proprietes(
                            { className: 'color-yellow' },
                            contexte,
                            etat,
                            'contact-2.1.1.0.1.2.0.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['contact-2.1.1.0.1.2.0.0.0.0'] ?? 'Agir ensemble',
                          )}
                        </span>
                      </h3>
                    )}
                  </div>
                  {!etat.masques.has('contact-2.1.1.0.1.2.1') && (
                    <p {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.2.1', 'p')}>
                      <span
                        {...proprietes(
                          { style: 'font-weight: 400' },
                          contexte,
                          etat,
                          'contact-2.1.1.0.1.2.1.0',
                          'span',
                        )}
                      >
                        {remplacerMarqueSite(
                          etat.textes['contact-2.1.1.0.1.2.1.0.0'] ??
                            'SOS SMB accompagne les personnes ',
                        )}
                      </span>
                      {remplacerMarqueSite(etat.textes['contact-2.1.1.0.1.2.1.1'] ?? 'Nos actions')}
                    </p>
                  )}
                  {!etat.masques.has('contact-2.1.1.0.1.2.2') && (
                    <p {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.2.2', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['contact-2.1.1.0.1.2.2.0'] ?? 'La santé mentale',
                      )}
                    </p>
                  )}
                </div>
                <div
                  {...proprietes(
                    { className: 'single-column' },
                    contexte,
                    etat,
                    'contact-2.1.1.0.1.3',
                    'div',
                  )}
                >
                  <div
                    {...proprietes(
                      { className: 'column-header' },
                      contexte,
                      etat,
                      'contact-2.1.1.0.1.3.0',
                      'div',
                    )}
                  >
                    {!etat.masques.has('contact-2.1.1.0.1.3.0.0') && (
                      <h3 {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.3.0.0', 'h3')}>
                        <span
                          {...proprietes(
                            { className: 'color-yellow' },
                            contexte,
                            etat,
                            'contact-2.1.1.0.1.3.0.0.0',
                            'span',
                          )}
                        >
                          {remplacerMarqueSite(
                            etat.textes['contact-2.1.1.0.1.3.0.0.0.0'] ?? 'Formation et ressources',
                          )}
                        </span>
                      </h3>
                    )}
                  </div>
                  {!etat.masques.has('contact-2.1.1.0.1.3.1') && (
                    <p {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.3.1', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['contact-2.1.1.0.1.3.1.0'] ??
                          'Ensemble, nous favorisons des échanges',
                      )}
                      <br {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.3.1.1', 'br')} />
                      {remplacerMarqueSite(
                        etat.textes['contact-2.1.1.0.1.3.1.2'] ?? '\nSOS SMB accompagne',
                      )}
                    </p>
                  )}
                  {!etat.masques.has('contact-2.1.1.0.1.3.2') && (
                    <p {...proprietes({}, contexte, etat, 'contact-2.1.1.0.1.3.2', 'p')}>
                      {remplacerMarqueSite(
                        etat.textes['contact-2.1.1.0.1.3.2.0'] ?? 'Nos actions associent écoute,',
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
  'strongminds-privacy-policy-0': (contexte, etat) => {
    const TitrePrincipal = contexte.secondaire ? 'h2' : 'h1';
    return (
      <section
        {...proprietes(
          {
            className: 'layout-section section-strongminds-single-column ',
            id: 'strongminds-single-column-block_3c317b8fe4038c3fe7f4b39788924131',
          },
          contexte,
          etat,
          'strongminds-privacy-policy-0',
          'section',
        )}
      >
        <div
          {...proprietes(
            { className: 'gutenberg-preview-img' },
            contexte,
            etat,
            'strongminds-privacy-policy-0.0',
            'div',
          )}
        ></div>
        <div
          {...proprietes(
            { className: 'cls-inner' },
            contexte,
            etat,
            'strongminds-privacy-policy-0.1',
            'div',
          )}
        >
          <style>
            {cssLocal(
              '\n\t#strongminds-single-column-block_3c317b8fe4038c3fe7f4b39788924131 {\n\t\t/* Add styles that use ACF values here */\n\t}\n',
              contexte.contenu.visuel,
            )}
          </style>
          <div
            {...proprietes(
              {
                id: 'strongminds-single-column-block_3c317b8fe4038c3fe7f4b39788924131',
                className: 'block-strongminds-single-column bg-white column-padding-small',
              },
              contexte,
              etat,
              'strongminds-privacy-policy-0.1.1',
              'div',
            )}
          >
            <div
              {...proprietes(
                { className: 'container container-small  scroll-interval' },
                contexte,
                etat,
                'strongminds-privacy-policy-0.1.1.0',
                'div',
              )}
            >
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.0') && (
                <TitrePrincipal
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.0', 'h1')}
                >
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.0.0'] ?? 'Confidentialité',
                  )}
                </TitrePrincipal>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.1') && (
                <p {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.1', 'p')}>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.1.0'] ??
                      'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.2') && (
                <p {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.2', 'p')}>
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.2.0',
                      'strong',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.2.0.0'] ?? 'La santé',
                    )}
                  </strong>
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.3') && (
                <p {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.3', 'p')}>
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.3.0',
                      'strong',
                    )}
                  >
                    <em
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.3.0.0',
                        'em',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['strongminds-privacy-policy-0.1.1.0.3.0.0.0'] ??
                          'Découvrez les ressources',
                      )}
                    </em>
                  </strong>
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.4') && (
                <p {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.4', 'p')}>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.4.0'] ??
                      'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble,',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.5') && (
                <p {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.5', 'p')}>
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.5.0',
                      'strong',
                    )}
                  >
                    <em
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.5.0.0',
                        'em',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['strongminds-privacy-policy-0.1.1.0.5.0.0.0'] ??
                          'SOS SMB accompagne',
                      )}
                    </em>
                  </strong>
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.6') && (
                <p {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.6', 'p')}>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.6.0'] ??
                      'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, ',
                  )}
                  <span
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.6.1',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.6.1.0'] ?? 'En savoir plus',
                    )}
                  </span>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.6.2'] ?? ' Découvrez ',
                  )}
                  <span
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.6.3',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.6.3.0'] ?? 'Nous contacter',
                    )}
                  </span>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.6.4'] ??
                      'SOS SMB accompagne les personnes et ',
                  )}
                  <span
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.6.5',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.6.5.0'] ?? 'Découvrir',
                    )}
                  </span>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.6.6'] ??
                      'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est ',
                  )}
                  <span
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.6.7',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.6.7.0'] ?? 'En savoir plus',
                    )}
                  </span>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.6.8'] ??
                      'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun.',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.7') && (
                <p {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.7', 'p')}>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.7.0'] ??
                      'SOS SMB accompagne les personnes et les ',
                  )}
                  <span
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.7.1',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.7.1.0'] ?? 'En savoir plus',
                    )}
                  </span>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.7.2'] ??
                      ' La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.8') && (
                <p {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.8', 'p')}>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.8.0'] ??
                      'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association.',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.9') && (
                <p {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.9', 'p')}>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.9.0'] ??
                      'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.10') && (
                <p
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.10', 'p')}
                >
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.10.0',
                      'strong',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.10.0.0'] ??
                        'SOS SMB accompagne les personnes',
                    )}
                  </strong>
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.11') && (
                <p
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.11', 'p')}
                >
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.11.0',
                      'strong',
                    )}
                  >
                    <em
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.11.0.0',
                        'em',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['strongminds-privacy-policy-0.1.1.0.11.0.0.0'] ??
                          'Nos actions associent',
                      )}
                    </em>
                  </strong>
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.11.1',
                      'strong',
                    )}
                  >
                    <br
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.11.1.0',
                        'br',
                      )}
                    />
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.11.1.1'] ?? '\n',
                    )}
                  </strong>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.11.2'] ??
                      'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit ',
                  )}
                  <span
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.11.3',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.11.3.0'] ?? 'Découvrir',
                    )}
                  </span>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.11.4'] ??
                      'Ensemble, nous favorisons des échanges respectueux et accessibles à ',
                  )}
                  <span
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.11.5',
                      'span',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.11.5.0'] ?? 'En savoir plus',
                    )}
                  </span>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.11.6'] ?? '\n',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.12') && (
                <p
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.12', 'p')}
                >
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.12.0',
                      'strong',
                    )}
                  >
                    <em
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.12.0.0',
                        'em',
                      )}
                    >
                      {remplacerMarqueSite(
                        etat.textes['strongminds-privacy-policy-0.1.1.0.12.0.0.0'] ??
                          'Nos actions associent',
                      )}
                    </em>
                  </strong>
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.13') && (
                <p
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.13', 'p')}
                >
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.13.0'] ??
                      'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour',
                  )}
                </p>
              )}
              <ul
                {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.14', 'ul')}
              >
                {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.14.0') && (
                  <li
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.14.0',
                      'li',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.14.0.0'] ??
                        'Découvrez les ressources et les possibilités de',
                    )}
                  </li>
                )}
                {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.14.1') && (
                  <li
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.14.1',
                      'li',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.14.1.0'] ??
                        'Ensemble, nous favorisons des',
                    )}
                  </li>
                )}
                {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.14.2') && (
                  <li
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.14.2',
                      'li',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.14.2.0'] ??
                        'SOS SMB accompagne',
                    )}
                  </li>
                )}
                {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.14.3') && (
                  <li
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.14.3',
                      'li',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.14.3.0'] ??
                        'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention,',
                    )}
                  </li>
                )}
                {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.14.4') && (
                  <li
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.14.4',
                      'li',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.14.4.0'] ??
                        'La santé mentale est un droit',
                    )}
                  </li>
                )}
                {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.14.5') && (
                  <li
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.14.5',
                      'li',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.14.5.0'] ??
                        'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par',
                    )}
                  </li>
                )}
                {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.14.6') && (
                  <li
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.14.6',
                      'li',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.14.6.0'] ??
                        'Ensemble, nous favorisons des échanges respectueux et accessibles à',
                    )}
                  </li>
                )}
                {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.14.7') && (
                  <li
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.14.7',
                      'li',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.14.7.0'] ??
                        'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans',
                    )}
                  </li>
                )}
                {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.14.8') && (
                  <li
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.14.8',
                      'li',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.14.8.0'] ??
                        'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et',
                    )}
                  </li>
                )}
              </ul>
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.15') && (
                <p
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.15', 'p')}
                >
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.15.0',
                      'strong',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.15.0.0'] ??
                        'La santé mentale',
                    )}
                    <br
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.15.0.1',
                        'br',
                      )}
                    />
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.15.0.2'] ?? '\n',
                    )}
                  </strong>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.15.1'] ??
                      'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.16') && (
                <p
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.16', 'p')}
                >
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.16.0',
                      'strong',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.16.0.0'] ??
                        'Ensemble, nous favorisons des',
                    )}
                    <br
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.16.0.1',
                        'br',
                      )}
                    />
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.16.0.2'] ?? '\n',
                    )}
                  </strong>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.16.1'] ??
                      'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.17') && (
                <p
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.17', 'p')}
                >
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.17.0',
                      'strong',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.17.0.0'] ?? 'Nos',
                    )}
                    <br
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.17.0.1',
                        'br',
                      )}
                    />
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.17.0.2'] ?? '\n',
                    )}
                  </strong>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.17.1'] ??
                      'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.18') && (
                <p
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.18', 'p')}
                >
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.18.0',
                      'strong',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.18.0.0'] ?? 'Découvrez les',
                    )}
                    <br
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.18.0.1',
                        'br',
                      )}
                    />
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.18.0.2'] ?? '\n',
                    )}
                  </strong>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.18.1'] ??
                      'Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble, nous favorisons des échanges respectueux et accessibles à chacun. Ensemble,',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.19') && (
                <p
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.19', 'p')}
                >
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.19.0',
                      'strong',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.19.0.0'] ??
                        'SOS SMB accompagne les personnes et',
                    )}
                    <br
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.19.0.1',
                        'br',
                      )}
                    />
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.19.0.2'] ?? '\n',
                    )}
                  </strong>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.19.1'] ??
                      'Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention, sensibilisation et formation. Nos actions associent écoute, prévention,',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.20') && (
                <p
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.20', 'p')}
                >
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.20.0',
                      'strong',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.20.0.0'] ?? 'La santé',
                    )}
                    <br
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.20.0.1',
                        'br',
                      )}
                    />
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.20.0.2'] ?? '\n',
                    )}
                  </strong>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.20.1'] ??
                      'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités',
                  )}
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.20.2',
                      'strong',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.20.2.0'] ?? ' ',
                    )}
                  </strong>
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.21') && (
                <p
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.21', 'p')}
                >
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.21.0',
                      'strong',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.21.0.0'] ??
                        'Ensemble, nous favorisons des échanges',
                    )}
                    <br
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.21.0.1',
                        'br',
                      )}
                    />
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.21.0.2'] ?? '\n',
                    )}
                  </strong>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.21.1'] ??
                      'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes',
                  )}
                </p>
              )}
              {!etat.masques.has('strongminds-privacy-policy-0.1.1.0.22') && (
                <p
                  {...proprietes({}, contexte, etat, 'strongminds-privacy-policy-0.1.1.0.22', 'p')}
                >
                  <strong
                    {...proprietes(
                      {},
                      contexte,
                      etat,
                      'strongminds-privacy-policy-0.1.1.0.22.0',
                      'strong',
                    )}
                  >
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.22.0.0'] ?? 'Nos',
                    )}
                    <br
                      {...proprietes(
                        {},
                        contexte,
                        etat,
                        'strongminds-privacy-policy-0.1.1.0.22.0.1',
                        'br',
                      )}
                    />
                    {remplacerMarqueSite(
                      etat.textes['strongminds-privacy-policy-0.1.1.0.22.0.2'] ?? '\n',
                    )}
                  </strong>
                  {remplacerMarqueSite(
                    etat.textes['strongminds-privacy-policy-0.1.1.0.22.1'] ??
                      'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un',
                  )}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  },
  'carte-article': (contexte, etat) => {
    return (
      <article {...proprietes({ className: 'post' }, contexte, etat, 'carte-article', 'article')}>
        <div
          {...proprietes({ className: 'post-thumbnail' }, contexte, etat, 'carte-article.0', 'div')}
        >
          <a {...proprietes({}, contexte, etat, 'carte-article.0.0', 'a')}>
            <img
              {...proprietes(
                { alt: 'Illustration SOS SMB', src: '@photo', loading: 'lazy' },
                contexte,
                etat,
                'carte-article.0.0.0',
                'img',
              )}
            />
          </a>
        </div>
        <div
          {...proprietes({ className: 'post-content' }, contexte, etat, 'carte-article.1', 'div')}
        >
          {!etat.masques.has('carte-article.1.0') && (
            <h2
              {...proprietes(
                { className: 'post-title' },
                contexte,
                etat,
                'carte-article.1.0',
                'h2',
              )}
            >
              {remplacerMarqueSite(etat.textes['carte-article.1.0.0'] ?? '\n\t\t')}
              <a {...proprietes({}, contexte, etat, 'carte-article.1.0.1', 'a')}>
                {remplacerMarqueSite(
                  etat.textes['carte-article.1.0.1.0'] ?? '\n\t\t\tEn savoir plus\t\t',
                )}
              </a>
              {remplacerMarqueSite(etat.textes['carte-article.1.0.2'] ?? '\n\t')}
            </h2>
          )}
          <div
            {...proprietes(
              { className: 'post-excerpt' },
              contexte,
              etat,
              'carte-article.1.1',
              'div',
            )}
          >
            {!etat.masques.has('carte-article.1.1.0') && (
              <p {...proprietes({}, contexte, etat, 'carte-article.1.1.0', 'p')}>
                {remplacerMarqueSite(
                  etat.textes['carte-article.1.1.0.0'] ??
                    'La santé mentale est un droit pour tous et mérite une attention dans chaque milieu. La santé mentale est un droit pour tous et mérite',
                )}
              </p>
            )}
          </div>
        </div>
        {!etat.masques.has('carte-article.2') && (
          <a
            {...proprietes(
              { className: 'read-more-button button' },
              contexte,
              etat,
              'carte-article.2',
              'a',
            )}
          >
            {remplacerMarqueSite(etat.textes['carte-article.2.0'] ?? 'Nous contacter')}
          </a>
        )}
      </article>
    );
  },
  archive: (contexte, etat) => {
    const TitrePrincipal = contexte.secondaire ? 'h2' : 'h1';
    return (
      <div {...proprietes({ id: 'content-wrapper' }, contexte, etat, 'archive', 'div')}>
        {!etat.masques.has('archive.0') && (
          <TitrePrincipal
            {...proprietes({ className: 'archive-header' }, contexte, etat, 'archive.0', 'h1')}
          >
            {remplacerMarqueSite(etat.textes['archive.0.0'] ?? 'S’informer')}
          </TitrePrincipal>
        )}
        <div
          {...proprietes(
            { className: 'container container-medium' },
            contexte,
            etat,
            'archive.1',
            'div',
          )}
        >
          {contexte.slots?.['catalogue'] ?? null}
        </div>
        <div {...proprietes({ style: 'clear:both;' }, contexte, etat, 'archive.2', 'div')}></div>
      </div>
    );
  },
  'carte-equipe': (contexte, etat) => {
    return (
      <div {...proprietes({ className: 'team-member' }, contexte, etat, 'carte-equipe', 'div')}>
        <a {...proprietes({}, contexte, etat, 'carte-equipe.0', 'a')}>
          <img
            {...proprietes(
              { decoding: 'async', alt: 'Illustration SOS SMB', src: '@photo', loading: 'lazy' },
              contexte,
              etat,
              'carte-equipe.0.0',
              'img',
            )}
          />
        </a>
        {!etat.masques.has('carte-equipe.1') && (
          <h3 {...proprietes({}, contexte, etat, 'carte-equipe.1', 'h3')}>
            <a {...proprietes({}, contexte, etat, 'carte-equipe.1.0', 'a')}>
              {remplacerMarqueSite(etat.textes['carte-equipe.1.0.0'] ?? 'Découvrir')}
            </a>
          </h3>
        )}
        {!etat.masques.has('carte-equipe.2') && (
          <h4 {...proprietes({}, contexte, etat, 'carte-equipe.2', 'h4')}>
            {remplacerMarqueSite(etat.textes['carte-equipe.2.0'] ?? 'Formation et ressources')}
          </h4>
        )}
      </div>
    );
  },
  'carte-galerie': (contexte, etat) => {
    return (
      <div
        {...proprietes({ className: 'single-multimedia' }, contexte, etat, 'carte-galerie', 'div')}
      >
        {!etat.masques.has('carte-galerie.0') && (
          <h2 {...proprietes({}, contexte, etat, 'carte-galerie.0', 'h2')}>
            {remplacerMarqueSite(
              etat.textes['carte-galerie.0.0'] ?? 'Prévention et sensibilisation',
            )}
          </h2>
        )}
        <div
          {...proprietes(
            { className: 'rll-youtube-player' },
            contexte,
            etat,
            'carte-galerie.1',
            'div',
          )}
        >
          {contexte.slots?.['image-galerie'] ?? null}
        </div>
        <div
          {...proprietes(
            { className: 'text-under-video' },
            contexte,
            etat,
            'carte-galerie.2',
            'div',
          )}
        >
          {!etat.masques.has('carte-galerie.2.0') && (
            <p {...proprietes({}, contexte, etat, 'carte-galerie.2.0', 'p')}>
              {remplacerMarqueSite(
                etat.textes['carte-galerie.2.0.0'] ??
                  'Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités de soutien proposées par l’association. Découvrez les ressources et les possibilités',
              )}
            </p>
          )}
        </div>
      </div>
    );
  },
  'carte-carrousel': (contexte, etat) => {
    return (
      <div {...proprietes({ className: 'single-slide' }, contexte, etat, 'carte-carrousel', 'div')}>
        {!etat.masques.has('carte-carrousel.0') && (
          <a {...proprietes({}, contexte, etat, 'carte-carrousel.0', 'a')}>
            {remplacerMarqueSite(
              etat.textes['carte-carrousel.0.0'] ??
                '\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t',
            )}
            <div
              {...proprietes(
                { className: 'thumbnail-wrap' },
                contexte,
                etat,
                'carte-carrousel.0.1',
                'div',
              )}
            >
              {remplacerMarqueSite(
                etat.textes['carte-carrousel.0.1.0'] ?? '\n\t\t\t\t\t\t\t\t\t\t\t\t\t',
              )}
              <div
                {...proprietes(
                  { className: 'thumbnail-under' },
                  contexte,
                  etat,
                  'carte-carrousel.0.1.1',
                  'div',
                )}
              ></div>
              {remplacerMarqueSite(
                etat.textes['carte-carrousel.0.1.2'] ?? '\n\t\t\t\t\t\t\t\t\t\t\t\t\t',
              )}
              <img
                {...proprietes(
                  {
                    decoding: 'async',
                    width: '785',
                    height: '1046',
                    className: 'attachment-card-square size-card-square wp-post-image',
                    alt: 'Illustration SOS SMB',
                    src: '@photo',
                    loading: 'lazy',
                  },
                  contexte,
                  etat,
                  'carte-carrousel.0.1.3',
                  'img',
                )}
              />
              {remplacerMarqueSite(
                etat.textes['carte-carrousel.0.1.4'] ?? '\t\t\t\t\t\t\t\t\t\t\t\t',
              )}
            </div>
            {remplacerMarqueSite(
              etat.textes['carte-carrousel.0.2'] ??
                '\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t',
            )}
            {!etat.masques.has('carte-carrousel.0.3') && (
              <h3
                {...proprietes(
                  { className: 'font-bebas font-size-35 color-blue line-height-1 weight-regular' },
                  contexte,
                  etat,
                  'carte-carrousel.0.3',
                  'h3',
                )}
              >
                {remplacerMarqueSite(etat.textes['carte-carrousel.0.3.0'] ?? 'Agir ensemble')}
              </h3>
            )}
            {remplacerMarqueSite(etat.textes['carte-carrousel.0.4'] ?? '\n\t\t\t\t\t\t\t\t\t\t')}
          </a>
        )}
        {!etat.masques.has('carte-carrousel.1') && (
          <p {...proprietes({}, contexte, etat, 'carte-carrousel.1', 'p')}>
            {remplacerMarqueSite(
              etat.textes['carte-carrousel.1.0'] ??
                'SOS SMB accompagne les personnes et les communautés dans leur recherche de bien-être. SOS SMB accompagne les personnes et les communautés dans leur recherche de',
            )}
          </p>
        )}
        {!etat.masques.has('carte-carrousel.2') && (
          <a {...proprietes({}, contexte, etat, 'carte-carrousel.2', 'a')}>
            {remplacerMarqueSite(etat.textes['carte-carrousel.2.0'] ?? 'Nous contacter')}
          </a>
        )}
      </div>
    );
  },
};

export function ModelePage({
  contenu,
  slots,
  secondaire = false,
}: {
  contenu: SectionReference;
  slots?: Record<string, ReactNode>;
  secondaire?: boolean;
}) {
  const modele = modeles[contenu.modele];
  if (!modele) throw new Error('Section inconnue : ' + contenu.modele);
  const contexte = { contenu, slots, secondaire };
  return (
    <>
      {contenu.ancre && <span id={contenu.ancre} className="tw:block tw:scroll-mt-28" />}
      {modele(contexte, preparer(contexte))}
    </>
  );
}
