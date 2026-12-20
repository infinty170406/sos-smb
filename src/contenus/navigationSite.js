// Navigation publique commune aux menus de bureau et de téléphone.
export const navigationSite = [
  { libelle: 'Accueil', vers: '/' },
  { libelle: 'Qui sommes-nous', vers: '/association', enfants: [
    { libelle: 'Notre histoire', vers: '/association#histoire' },
    { libelle: 'Mission, vision et valeurs', vers: '/association#mission' },
    { libelle: 'Notre équipe', vers: '/association#equipe' },
  ] },
  { libelle: 'Programmes', vers: '/programmes', enfants: [
    { libelle: 'Nos interventions', vers: '/programmes#soutien' },
    { libelle: 'Publics concernés', vers: '/programmes#publics' },
    { libelle: 'Partenariats', vers: '/programmes#partenariats' },
    { libelle: 'Questions fréquentes', vers: '/programmes#faq' },
  ] },
  { libelle: 'Actualités', vers: '/actualites', enfants: [
    { libelle: 'Articles et événements', vers: '/actualites' },
    { libelle: 'Galerie', vers: '/actualites#galerie' },
  ] },
  { libelle: 'S’informer', vers: '/ressources' },
  { libelle: 'Contact', vers: '/contact' },
  { libelle: 'Faire un don', vers: '/don', accent: true },
];

const colonnesPied = [
  { libelle: 'SOS SMB', vers: '/association', enfants: [
    { libelle: 'Notre histoire', vers: '/association#histoire' },
    { libelle: 'Notre équipe', vers: '/association#equipe' },
    { libelle: 'Mission et valeurs', vers: '/association#mission' },
  ] },
  { libelle: 'Programmes', vers: '/programmes', enfants: [
    { libelle: 'Nos interventions', vers: '/programmes#soutien' },
    { libelle: 'Publics concernés', vers: '/programmes#publics' },
    { libelle: 'Questions fréquentes', vers: '/programmes#faq' },
    { libelle: 'S’informer', vers: '/ressources' },
  ] },
  { libelle: 'Agir avec nous', vers: '/contact', enfants: [
    { libelle: 'Contact', vers: '/contact' },
    { libelle: 'Bénévolat', vers: '/contact?motif=benevolat' },
    { libelle: 'Partenariats', vers: '/contact?motif=partenariat' },
    { libelle: 'Faire un don', vers: '/don' },
    { libelle: 'Actualités', vers: '/actualites' },
  ] },
];

function creerEntree(documentCapture, entree, racine = false, pied = false, support = '') {
  const li = documentCapture.createElement('li');
  li.className = 'menu-item';
  if (racine && entree.accent) li.classList.add('highlight');
  const lien = documentCapture.createElement('a');
  lien.textContent = entree.libelle;
  lien.setAttribute('href', entree.enfants && !pied ? '#' : entree.vers);
  li.appendChild(lien);
  if (entree.enfants) {
    li.classList.add('menu-item-has-children', 'parent-menu-item-has-children');
    const sousMenu = documentCapture.createElement('ul');
    sousMenu.className = 'sub-menu';
    if (!pied && support) {
      sousMenu.id = 'sos-menu-' + support + '-' + entree.vers.split('/').pop();
      lien.setAttribute('role', 'button');
      lien.setAttribute('aria-controls', sousMenu.id);
      lien.setAttribute('aria-expanded', 'false');
    }
    for (const enfant of entree.enfants) sousMenu.appendChild(creerEntree(documentCapture, enfant));
    li.appendChild(sousMenu);
  }
  return li;
}

export function appliquerMenusSite(documentCapture) {
  for (const liste of documentCapture.querySelectorAll('header .nav-menu > .nav-list, #slideout-nav .menu')) {
    const support = liste.closest('#slideout-nav') ? 'mobile' : 'bureau';
    liste.replaceChildren(...navigationSite.map(entree => creerEntree(documentCapture, entree, true, false, support)));
  }
  const listesPied = documentCapture.querySelectorAll('footer .menu-footer-left-container > ul, footer .menu-footer-middle-container > ul, footer .menu-footer-right-container > ul');
  listesPied.forEach((liste, index) => {
    const colonne = colonnesPied[index];
    if (colonne) liste.replaceChildren(creerEntree(documentCapture, colonne, true, true));
  });
  documentCapture.querySelector('#creditslide')?.remove();
  const pied = documentCapture.querySelector('footer .footer-right');
  if (pied) {
    pied.replaceChildren(documentCapture.createTextNode('Copyright © 2026 SOS SMB | '));
    const lien = documentCapture.createElement('a');
    lien.href = '/confidentialite';
    lien.textContent = 'Confidentialité';
    pied.appendChild(lien);
  }
  for (const lien of documentCapture.querySelectorAll('header .header-donate-wrap a, #slideout-menu .header-donate-wrap a')) {
    lien.href = '/don';
    lien.removeAttribute('target');
    lien.removeAttribute('rel');
    lien.textContent = 'Faire un don';
  }
}

export function remplacerMarqueSite(texte) {
  return texte.replace(/strong[\s-]*minds/gi, 'SOS SMB');
}

// Les libellés lisibles et accessibles portent le nom du site SOS SMB.
export function appliquerMarqueSite(documentCapture) {
  const parcours = documentCapture.createTreeWalker(documentCapture.body, NodeFilter.SHOW_TEXT);
  let noeud;
  while ((noeud = parcours.nextNode())) {
    if (!noeud.parentElement?.closest('script, style, svg, noscript')) noeud.data = remplacerMarqueSite(noeud.data);
  }
  for (const attribut of ['alt', 'title', 'aria-label', 'placeholder']) {
    for (const element of documentCapture.body.querySelectorAll('[' + attribut + ']')) {
      element.setAttribute(attribut, remplacerMarqueSite(element.getAttribute(attribut)));
    }
  }
}
