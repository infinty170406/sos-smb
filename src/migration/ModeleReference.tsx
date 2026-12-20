import { createElement, Fragment, type CSSProperties, type ReactNode } from 'react';
import { recolorerCss } from '../contenus/couleursInterface.js';
import { remplacerMarqueSite } from '../contenus/navigationSite.js';
import type { SectionReference } from '../contenus/textesInterfaces';
import modelesJSON from '../contenus/modelesReference.json';
import ornementDroit from '../assets/ornement-droit.svg';
import ornementGauche from '../assets/ornement-gauche.svg';

type Noeud = {
  tag?: string;
  attributs?: Record<string, string>;
  enfants?: Noeud[];
  texte?: string;
  css?: string;
  liaison?: string;
  slot?: string;
};
type Modele = { arbre: Noeud };
const modeles = modelesJSON as unknown as Record<string, Modele>;
type Contexte = {
  contenu: SectionReference;
  slots?: Record<string, ReactNode>;
  secondaire?: boolean;
};

const nomsAttributs: Record<string, string> = {
  for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength',
  colspan: 'colSpan', rowspan: 'rowSpan', 'viewbox': 'viewBox', 'preserveaspectratio': 'preserveAspectRatio',
  'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin',
  'fill-rule': 'fillRule', 'clip-rule': 'clipRule', 'clip-path': 'clipPath',
  'stop-color': 'stopColor', 'stop-opacity': 'stopOpacity', 'xlink:href': 'xlinkHref',
  fetchpriority: 'fetchpriority',
};

function visuelLocal(chemin?: string) {
  if (!chemin) chemin = '/images/sos/ecoute.webp';
  const adresse = chemin.startsWith('/images/') ? import.meta.env.BASE_URL + chemin.slice(1) : chemin;
  return adresse.replace(/[<>"'\\()\n\r]/g, caractere => '%' + caractere.charCodeAt(0).toString(16).toUpperCase());

}
function cssLocal(css: string, visuel?: string) {
  return recolorerCss(css).replaceAll('__VISUEL__', visuelLocal(visuel));
}

function styleReact(css: string): CSSProperties {
  const declarations: string[] = [];
  let debut = 0, profondeur = 0, quote = '';
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (quote) {
      if (c === quote && css[i - 1] !== '\\') quote = '';
    } else if (c === '"' || c === "'") quote = c;
    else if (c === '(') profondeur++;
    else if (c === ')') profondeur--;
    else if (c === ';' && profondeur === 0) {
      declarations.push(css.slice(debut, i)); debut = i + 1;
    }
  }
  declarations.push(css.slice(debut));
  const style: Record<string, string> = {};
  for (const declaration of declarations) {
    const separateur = declaration.indexOf(':');
    if (separateur < 0) continue;
    const nom = declaration.slice(0, separateur).trim();
    const valeur = declaration.slice(separateur + 1).trim().replace(/\s*!important\s*$/, '');
    if (!nom || !valeur) continue;
    const cle = nom.startsWith('--') ? nom : nom.replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, lettre: string) => lettre.toUpperCase());
    style[cle] = valeur;
  }
  return style as CSSProperties;
}

function attributsReact(source: Record<string, string>, contexte: Contexte) {
  const attributs: Record<string, unknown> = {};
  for (const [nom, valeur] of Object.entries(source)) {
    if (nom === 'style') attributs.style = styleReact(cssLocal(valeur, contexte.contenu.visuel));
    else if (nom === 'src') {
      attributs.src = valeur === '@ornement-droit' ? ornementDroit
        : valeur === '@ornement-gauche' ? ornementGauche
        : visuelLocal(contexte.contenu.visuel);
    } else attributs[nomsAttributs[nom.toLowerCase()] || nom] = valeur;
  }
  return attributs;
}

// La répartition conserve les éléments typographiques imbriqués de la référence.
function feuilles(noeud: Noeud, chemin: string, resultat: { chemin: string; texte: string }[]) {
  if (noeud.texte !== undefined) {
    if (noeud.texte.trim()) resultat.push({ chemin, texte: noeud.texte });
    return;
  }
  noeud.enfants?.forEach((enfant, i) => {
    if ((!enfant.liaison || enfant.liaison.startsWith('lien-')) && !enfant.css) feuilles(enfant, chemin + '.' + i, resultat);
  });
}
function repartir(noeud: Noeud, chemin: string, valeur: string) {
  const parties: { chemin: string; texte: string }[] = [];
  feuilles(noeud, chemin, parties);
  const mots = valeur.split(/\s+/).filter(Boolean);
  const poids = parties.map(p => p.texte.trim().length);
  const total = poids.reduce((a, b) => a + b, 0) || 1;
  const resultat: Record<string, string> = {};
  let cumul = 0, dernier = 0;
  parties.forEach((p, i) => {
    cumul += poids[i];
    const fin = i === parties.length - 1 ? mots.length : Math.round(mots.length * cumul / total);
    const texte = mots.slice(dernier, fin).join(' ');
    resultat[p.chemin] = texte ? (p.texte.match(/^\s*/)?.[0] || '') + texte + (p.texte.match(/\s*$/)?.[0] || '') : '';
    dernier = fin;
  });
  return resultat;
}

function rendre(noeud: Noeud, contexte: Contexte, chemin: string, substitutions: Record<string, string>): ReactNode {
  if (noeud.slot) return <Fragment key={chemin}>{contexte.slots?.[noeud.slot] ?? null}</Fragment>;
  if (noeud.texte !== undefined) return remplacerMarqueSite(substitutions[chemin] ?? noeud.texte);
  if (noeud.css !== undefined) {
    return <style key={chemin} dangerouslySetInnerHTML={{ __html: cssLocal(noeud.css, contexte.contenu.visuel) }} />;
  }
  if (!noeud.tag) return null;
  let tag = noeud.tag;
  const attributs = attributsReact(noeud.attributs || {}, contexte);
  if (contexte.secondaire && attributs.id === 'content-wrapper') delete attributs.id;
  let textes = substitutions;
  if (noeud.liaison) {
    const [type, indice] = noeud.liaison.split(':');
    const i = Number(indice);
    if (type === 'titre' || type === 'texte') {
      const valeur = type === 'titre' ? contexte.contenu.titres?.[i] : contexte.contenu.textes?.[i];
      if (!valeur) return null;
      textes = { ...substitutions, ...repartir(noeud, chemin, valeur) };
    } else if (type === 'action' || type === 'lien-titre' || type === 'lien-inline') {
      const action = contexte.contenu.actions?.[i] || (type !== 'action' ? contexte.contenu.actions?.[0] || { vers: '/contact', libelle: '' } : undefined);
      if (!action) return null;
      attributs.href = action.vers;
      if (type === 'action') textes = { ...substitutions, ...repartir(noeud, chemin, action.libelle) };
    }
  }
  if (contexte.secondaire && tag === 'h1') tag = 'h2';
  const classe = String(attributs.className || '');
  if (classe.split(' ').includes('strongminds-carousel')) {
    attributs.className = classe + ' sos-carrousel-reference tw:flex tw:overflow-x-auto tw:snap-x';
  }
  if (tag === 'button' && /slick-(prev|next)-custom/.test(classe)) {
    const sens = classe.includes('prev') ? -1 : 1;
    attributs.type = 'button';
    attributs['aria-label'] = sens < 0 ? 'Précédent' : 'Suivant';
    attributs.onClick = (event: { currentTarget: HTMLElement }) => {
      const carrousel = event.currentTarget.closest('.carousel-container')?.querySelector('.sos-carrousel-reference');
      carrousel?.scrollBy({ left: sens * carrousel.clientWidth / 3, behavior: 'smooth' });
    };
  }
  const enfants = noeud.enfants?.map((enfant, i) => rendre(enfant, contexte, chemin + '.' + i, textes));
  // Les éléments vides, notamment img et br, ne reçoivent pas d’enfants React.
  if (['img', 'br', 'hr', 'input', 'source', 'wbr'].includes(tag)) return createElement(tag, { ...attributs, key: chemin });
  return createElement(tag, { ...attributs, key: chemin }, enfants);
}

export function ModeleReference({ contenu, slots, secondaire = false }: {
  contenu: SectionReference; slots?: Record<string, ReactNode>; secondaire?: boolean;
}) {
  const modele = modeles[contenu.modele];
  if (!modele) throw new Error('Modèle de référence inconnu : ' + contenu.modele);
  return <>
    {contenu.ancre && <span id={contenu.ancre} className="tw:block tw:scroll-mt-28" />}
    {rendre(modele.arbre, { contenu, slots, secondaire }, contenu.modele, {})}
  </>;
}
