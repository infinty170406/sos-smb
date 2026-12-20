export const pages = {
  '/': [
    'Santé mentale et bien-être pour tous',
    'SOS SMB est une association camerounaise basée à Yaoundé qui accompagne les personnes et les familles par l’écoute, la prévention et la sensibilisation.',
  ],
  '/association': [
    'Qui sommes-nous',
    'Découvrez l’histoire de SOS SMB, son équipe, ses valeurs et ses missions au Cameroun.',
  ],
  '/programmes': [
    'Nos programmes',
    'Écoute, sensibilisation, formation et partenariats de SOS SMB. Consultez les réponses aux questions fréquentes.',
  ],
  '/ressources': [
    'S’informer',
    'Retrouvez les articles, guides et outils de SOS SMB sur le bien-être, la prévention et le soutien aux proches.',
  ],
  '/actualites': [
    'Actualités',
    'Retrouvez les événements, les publications et la galerie de SOS SMB.',
  ],
  '/don': [
    'Faire un don',
    'Découvrez comment soutenir les actions de SOS SMB et vérifier le bénéficiaire de votre don.',
  ],
  '/contact': [
    'Contact',
    'Contactez SOS SMB à Yaoundé pour demander un accompagnement ou proposer votre participation à nos actions.',
  ],
  '/mentions-legales': [
    'Mentions légales',
    'Informations relatives à l’association éditrice et à la publication du site SOS SMB.',
  ],
  '/confidentialite': [
    'Politique de confidentialité',
    'Comment SOS SMB utilise vos informations de contact et vos témoignages.',
  ],
} as const;
export type Chemin = keyof typeof pages;
