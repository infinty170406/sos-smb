// Conserve le logo SOS SMB dans les emplacements de la capture.
export function appliquerLogo(documentCapture) {
  for (const image of documentCapture.querySelectorAll(
    'header.site-header img.logo, header.site-header img.footer-logo, footer.site-footer img.footer-logo',
  )) {
    image.setAttribute('src', import.meta.env.BASE_URL + 'images/logo.jpeg');
    image.removeAttribute('srcset');
    image.removeAttribute('sizes');
    image.setAttribute('alt', 'SOS Santé Mentale et Bien-Être pour Tous');
    image.classList.add('logo-sos');
    const lien = image.closest('a');
    if (lien) {
      lien.setAttribute('href', '/');
      lien.setAttribute('aria-label', 'SOS SMB — Accueil');
      lien.removeAttribute('target');
      lien.removeAttribute('rel');
    }
  }

  // Les appels au don restent dirigés vers les coordonnées de SOS SMB.
  for (const lien of documentCapture.querySelectorAll('a[href]')) {
    const adresse = lien.getAttribute('href') || '';
    if (/^https?:\/\/(?:www\.)?strongminds\.org\/donate\/?(?:[?#].*)?$/i.test(adresse)) {
      const estBanniere = lien.closest('.section-strongminds-hero')?.matches(':first-child');
      lien.setAttribute('href', estBanniere ? 'tel:+237670069084' : '/don');
      lien.removeAttribute('target');
    }
  }
}
