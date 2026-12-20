import textes from './textes-fr.json';

export function normaliserTexte(texte) {
  return texte.replace(/\s+/g, ' ').trim();
}

export function traduireTexte(texte) {
  const cle = normaliserTexte(texte);
  if (!Object.hasOwn(textes, cle)) return texte;
  const debut = texte.match(/^\s*/)[0];
  const fin = texte.match(/\s*$/)[0];
  return debut + textes[cle] + fin;
}

// Seuls les nœuds textuels et les attributs destinés aux lecteurs sont adaptés.
// Les chemins, les médias, les classes et les styles restent ceux de la capture.
export function appliquerTextes(documentCapture) {
  const corps = documentCapture.body;
  const parcours = documentCapture.createTreeWalker(corps, NodeFilter.SHOW_TEXT);
  let noeud;
  while ((noeud = parcours.nextNode())) {
    if (!noeud.parentElement?.closest('script, style, noscript, svg')) {
      noeud.data = traduireTexte(noeud.data);
    }
  }
  for (const attribut of ['alt', 'aria-label', 'title', 'placeholder', 'data-alt']) {
    for (const element of corps.querySelectorAll('[' + attribut + ']')) {
      element.setAttribute(attribut, traduireTexte(element.getAttribute(attribut)));
    }
  }
}
