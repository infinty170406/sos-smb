// Correspondances entre les liens de la capture et les pages publiques de SOS SMB.
const destinations = {
  '/about': '/association',
  '/who-we-are': '/association#equipe',
  '/board-of-trustees': '/association#valeurs',
  '/job-vacancies': '/contact?motif=benevolat',
  '/supporters': '/contact?motif=partenariat',
  '/strongminds-faqs': '/programmes#faq',
  '/contact': '/contact',
  '/why-mental-health': '/ressources',
  '/depression-treatment': '/programmes#soutien',
  '/scaling-through-partnerships': '/programmes#partenariats',
  '/district-led-integration': '/programmes#communautes',
  '/global-advocacy': '/programmes#plaidoyer',
  '/where-we-work': '/programmes#publics',
  '/women-and-girls': '/programmes#publics',
  '/men-and-boys': '/programmes#publics',
  '/adolescents-in-schools': '/programmes#publics',
  '/refugees': '/programmes#publics',
  '/our-impact': '/actualites',
  '/quarterly-reports': '/actualites',
  '/evidence': '/ressources',
  '/media-awards-and-validation': '/actualites',
  '/multimedia': '/actualites#galerie',
  '/stories-and-updates': '/actualites',
  '/search': '/ressources',
  '/email-signup': '/actualites',
  '/donate': '/don',
  '/audited-financials': '/don#transparence',
  '/strongminds-privacy-policy': '/confidentialite',
  '/whistleblower-policy': '/mentions-legales',
  '/press-center': '/contact?motif=information',
  '/brand-partnerships': '/contact?motif=partenariat',
};

export function destinationLocale(adresse) {
  try {
    const url = new URL(adresse, 'https://sos-smb.invalid');
    if (!/(^|\.)strongminds\.org$/i.test(url.hostname)) return null;
    const chemin = url.pathname.replace(/\/+$/, '') || '/';
    if (destinations[chemin]) return destinations[chemin];
    if (chemin === '/') return '/';
    if (/^\/mental-health-|^\/maternal-mental-health-|^\/depression-in-/.test(chemin)) {
      return '/ressources';
    }
    return '/actualites';
  } catch {
    return null;
  }
}

export function appliquerNavigationLocale(documentCapture) {
  for (const lien of documentCapture.querySelectorAll('a[href]')) {
    const adresse = lien.getAttribute('href');
    if (/^mailto:.*strong[\s-]*minds/i.test(adresse)) {
      lien.setAttribute('href', 'mailto:sos.smb5@gmail.com');
      continue;
    }
    if (lien.closest('.single-slide')) {
      lien.setAttribute('href', '/actualites');
      lien.removeAttribute('target');
      continue;
    }
    const destination = lien.textContent.trim() === 'S’informer' && lien.closest('header, footer')
      ? '/ressources'
      : destinationLocale(adresse);
    if (destination) {
      lien.setAttribute('href', destination);
      lien.removeAttribute('target');
      lien.removeAttribute('rel');
    } else if (lien.matches('header a, footer a') && /^https?:\/\//i.test(adresse)) {
      // Les comptes sociaux et crédits de StrongMinds ne sont pas ceux de SOS SMB.
      const texte = lien.textContent.trim();
      if (!texte || /facebook|instagram|linkedin|youtube|twitter|x\.com/i.test(adresse)) {
        lien.removeAttribute('href');
        lien.removeAttribute('target');
        lien.removeAttribute('rel');
        lien.setAttribute('aria-disabled', 'true');
      } else if (lien.closest('footer')) {
        lien.setAttribute('href', '/mentions-legales');
        lien.removeAttribute('target');
        lien.textContent = 'Mentions légales';
      }
    } else if (/^https?:\/\//i.test(adresse) && lien.closest('main')) {
      lien.setAttribute('href', '/ressources');
      lien.removeAttribute('target');
    }
  }

  const pied = documentCapture.querySelector('footer.site-footer');
  if (pied) {
    const navigation = documentCapture.createElement('nav');
    navigation.className = 'sos-liens-legaux';
    navigation.setAttribute('aria-label', 'Informations légales');
    navigation.innerHTML = '<a href="/mentions-legales">Mentions légales</a><a href="/confidentialite">Politique de confidentialité</a>';
    pied.appendChild(navigation);
  }
}
