const visuels = {
  ecoute: 'Illustration d’une conversation attentive',
  jeunesse: 'Illustration d’un échange entre jeunes adultes',
  formation: 'Illustration d’un atelier de formation',
  communaute: 'Illustration d’une discussion communautaire',
  accompagnement: 'Illustration d’un entretien de soutien',
  emotions: 'Illustration d’un moment de réflexion personnelle',
  famille: 'Illustration d’un échange en famille',
  travail: 'Illustration d’une discussion au travail',
  'bien-etre': 'Illustration d’une promenade en plein air',
};

const themes = [
  [/travail|profession|collegue/, ['travail', 'formation']],
  [/jeun|adolesc|scol|universit|etudiant/, ['jeunesse', 'formation']],
  [/famill|parent|maternel|aidant|neonat/, ['famille', 'ecoute']],
  [/stress|emotion|angoisse|anxiete|crise|depress/, ['emotions', 'ecoute', 'bien-etre']],
  [/trauma|resilien|deuil|violence|abus/, ['accompagnement', 'ecoute']],
  [/formati|educat|sensibilis|atelier|ressource|guide/, ['formation', 'jeunesse']],
  [/commun|inclusion|discrimin|stigmati|droits|politique|migration/, ['communaute', 'formation']],
  [/soutien|ecoute|psycholog|orientation|handicap/, ['ecoute', 'accompagnement']],
  [/bien.etre|qualite de vie|climat|loisir|numerique/, ['bien-etre', 'emotions']],
];

export function choisirVisuel(titre) {
  const texte = titre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const choix = themes.find(([motif]) => motif.test(texte))?.[1] || ['communaute', 'ecoute', 'formation'];
  const empreinte = Array.from(texte).reduce((total, lettre) => total + lettre.codePointAt(0), 0);
  return choix[empreinte % choix.length];
}

const sections = {
  4: { fichier: 'sos/ecoute-portrait.webp', alt: visuels.accompagnement, largeur: 819, hauteur: 1024 },
  5: { fichier: 'groupe.webp', alt: visuels.communaute, largeur: 1398, hauteur: 780 },
  8: { fichier: 'ecoute.webp', alt: visuels.ecoute, largeur: 1200, hauteur: 627 },
  9: { fichier: 'sos/ecoute.webp', alt: visuels.ecoute, largeur: 1320, hauteur: 784 },
  10: { fichier: 'sos/atelier.webp', alt: visuels.formation, largeur: 1080, hauteur: 1080 },
};

export function appliquerImages(documentCapture, base = import.meta.env.BASE_URL) {
  const chemin = (fichier) => base + 'images/' + fichier;
  const blocs = Array.from(documentCapture.querySelectorAll('main .entry-content > section'));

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
      const carte = image.closest('.single-slide');
      const sujet = carte && choisirVisuel(carte.querySelector('h3')?.textContent || '');
      const visuel = sujet
        ? { fichier: 'sos/' + sujet + '.webp', alt: visuels[sujet] }
        : sections[index];
      if (!visuel) continue;
      image.setAttribute('src', chemin(visuel.fichier));
      image.setAttribute('alt', visuel.alt);
      for (const attribut of ['srcset', 'sizes', 'data-photo', 'data-src', 'data-srcset']) {
        image.removeAttribute(attribut);
      }
      if (visuel.largeur) {
        // Les dimensions de référence préservent les proportions de chaque emplacement.
        image.setAttribute('width', String(visuel.largeur));
        image.setAttribute('height', String(visuel.hauteur));
        image.style.aspectRatio = visuel.largeur + ' / ' + visuel.hauteur;
      }
      image.style.objectFit = 'cover';
    }
  }

  // Les anciennes vidéos ne correspondent pas aux nouvelles illustrations.
  for (const lecteur of documentCapture.querySelectorAll('.video-left-link .rll-youtube-player, .video-left-link .play-button')) {
    lecteur.remove();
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
