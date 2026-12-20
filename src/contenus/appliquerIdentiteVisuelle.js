// Les médias provisoires sont locaux. Les photos officielles pourront les remplacer.
export function appliquerIdentiteVisuelle(documentCapture) {
  const base = import.meta.env.BASE_URL;
  const chemin = (nom) => base + 'images/' + nom;
  function remplacerImage(image, fichier, texteAlternatif) {
    image.setAttribute('src', chemin(fichier));
    image.removeAttribute('srcset');
    image.removeAttribute('sizes');
    image.setAttribute('alt', texteAlternatif);
  }

  for (const image of documentCapture.querySelectorAll(
    'header.site-header img.logo, header.site-header img.footer-logo, footer.site-footer img.footer-logo',
  )) {
    remplacerImage(image, 'logo.jpeg', 'SOS Santé Mentale et Bien-Être pour Tous');
    image.classList.add('logo-sos');
  }

  for (const image of documentCapture.querySelectorAll('main .entry-content img')) {
    if (image.matches('.left-flourish, .right-flourish, .play-button')) continue;
    if (image.closest('.section-strongminds-carousel')) {
      remplacerImage(image, 'ressource.svg', '');
    } else {
      remplacerImage(image, 'groupe.webp', 'Illustration provisoire d’un échange en groupe');
    }
  }

  // La vidéo de référence appartient à un autre organisme. La zone reste disponible
  // pour une future vidéo de l’association.
  for (const lecteur of documentCapture.querySelectorAll('.rll-youtube-player')) {
    const attente = documentCapture.createElement('div');
    attente.className = 'video-sos-attente';
    attente.textContent = 'Vidéo SOS SMB à venir';
    lecteur.replaceWith(attente);
  }

  for (const lien of documentCapture.querySelectorAll('a[href]')) {
    const adresse = lien.getAttribute('href') || '';
    if (/^https?:\/\/(?:www\.)?strongminds\.org\/donate\/?(?:[?#].*)?$/i.test(adresse)) {
      const estBanniere = lien.closest('.section-strongminds-hero')?.matches(':first-child');
      lien.setAttribute('href', estBanniere ? 'tel:+237670069084' : '#sos-soutenir');
      lien.removeAttribute('target');
    }
  }
}
