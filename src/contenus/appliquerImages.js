import { choisirPhotographie } from './photographies';

const sections = {
  4: ['/images/pexels/ecoute-01.webp', 'Photo illustrative d’une conversation'],
  5: ['/images/pexels/communaute-03.webp', 'Photo illustrative d’un groupe en échange'],
  8: ['/images/pexels/communaute-02.webp', 'Photo illustrative d’un groupe en échange'],
  10: ['/images/pexels/formation-10.webp', 'Photo illustrative de jeunes réunis'],
};

export function appliquerImages(documentCapture, base = import.meta.env.BASE_URL) {
  const chemin = (fichier) => base + 'images/' + fichier;
  const blocs = Array.from(documentCapture.querySelectorAll('main .entry-content > section'));
  const utilisations = new Map(Object.values(sections).map(([fichier]) => [fichier, 1]));
  let position = 0;

  for (const bloc of blocs) {
    const index = blocs.indexOf(bloc);
    if (bloc.matches('.section-strongminds-hero')) {
      const fichier = index === 0 ? 'sos/accueil.webp' : 'sos/groupe-banniere.webp';
      for (const style of bloc.querySelectorAll('style')) {
        style.textContent = style.textContent.replace(
          /background-image\s*:\s*url\([^)]*\)/gi,
          () => 'background-image: url("' + chemin(fichier) + '")',
        );
      }
    }

    for (const image of bloc.querySelectorAll('img')) {
      if (image.matches('.left-flourish, .right-flourish, .play-button')) continue;
      if (bloc.matches('.section-strongminds-video-block')) continue;
      const carte = image.closest('.single-slide');
      const titre = carte?.querySelector('h3')?.textContent || '';
      const visuel = carte
        ? [choisirPhotographie(titre, utilisations, position++), 'Photographie illustrative sur le thème de la santé mentale']
        : sections[index];
      if (!visuel) continue;
      image.setAttribute('src', base + visuel[0].replace(/^\//, ''));
      image.setAttribute('alt', visuel[1]);
      for (const attribut of ['srcset', 'sizes', 'data-photo', 'data-src', 'data-srcset']) {
        image.removeAttribute(attribut);
      }
      image.removeAttribute('width');
      image.removeAttribute('height');
      image.style.aspectRatio = 'auto';
      image.style.objectFit = 'cover';
    }
  }

  // La vidéo fournie remplace le visuel du bloc « Écouter, accompagner, rétablir ».
  for (const cadre of documentCapture.querySelectorAll('main .section-strongminds-video-block .video-left-link')) {
    const video = documentCapture.createElement('video');
    video.setAttribute('controls', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('preload', 'none');
    video.setAttribute('poster', chemin('sos/presentation-sos-smb.webp'));
    video.setAttribute('aria-label', 'Présentation vidéo de SOS SMB');
    video.setAttribute('width', '960');
    video.setAttribute('height', '540');
    video.setAttribute('src', chemin('sos/presentation-sos-smb.mp4'));
    video.textContent = 'Votre navigateur ne permet pas de lire cette vidéo.';
    cadre.replaceChildren(video);
  }

  // Conserver les conteneurs et leurs styles sans rendre les images cliquables.
  for (const lien of documentCapture.querySelectorAll('a:has(img)')) {
    // Les logos permettent de revenir à l’accueil.
    if (lien.querySelector('img.logo, img.footer-logo')) continue;
    for (const attribut of ['href', 'target', 'rel', 'onclick', 'tabindex', 'role']) {
      lien.removeAttribute(attribut);
    }
    lien.classList.add('sos-image-sans-lien');
  }
  for (const image of documentCapture.querySelectorAll('img')) {
    image.removeAttribute('onclick');
  }
}
