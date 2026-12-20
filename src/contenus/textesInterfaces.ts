export type Action = { libelle: string; vers: string };
export type SectionReference = {
  modele: string;
  titres?: string[];
  textes?: string[];
  actions?: Action[];
  visuel?: string;
  ancre?: string;
};

const action = (libelle: string, vers: string): Action => ({ libelle, vers });
const contact = action('Nous contacter', '/contact');
const programmes = action('Découvrir nos programmes', '/programmes');
const ressources = action('Consulter les ressources', '/ressources');
const visuels = {
  accueil: '/images/pexels/ecoute-01.webp',
  ecoute: '/images/pexels/ecoute-01.webp',
  groupe: '/images/pexels/communaute-03.webp',
  atelier: '/images/pexels/formation-01.webp',
  formation: '/images/pexels/formation-04.webp',
  jeunesse: '/images/pexels/formation-10.webp',
  travail: '/images/pexels/travail-01.webp',
};

export const pagesReference: Record<string, SectionReference[]> = {
  '/association': [
    { modele: 'about-0', titres: ['Qui sommes-nous'], textes: ['SOS Santé Mentale et Bien-Être pour Tous, une association camerounaise engagée dans l’écoute et la prévention.'], visuel: visuels.groupe },
    { modele: 'about-1', ancre: 'histoire', titres: ['Notre histoire'], textes: ['SOS SMB est née en mai 2020 à Yaoundé, lors d’une randonnée au mont Eloumden réunissant des élèves et des étudiants.', 'Cette initiative de F. Kloran Sardou Ukpong a donné naissance à une association consacrée à la santé mentale et au bien-être.'] },
    { modele: 'about-2', ancre: 'mission', titres: ['Notre mission'], textes: ['Offrir un soutien psychologique et émotionnel aux personnes et aux communautés.', 'Développer l’éducation, la sensibilisation et la formation en santé mentale.', 'Favoriser la prise en compte de la psychologie dans les questions de développement.', 'Accompagner les personnes en situation de crise ou de souffrance.', 'Mobiliser les acteurs locaux autour du bien-être mental.'], actions: [programmes, ressources, contact], visuel: visuels.ecoute },
    { modele: 'about-3', ancre: 'vision', titres: ['Notre vision'], textes: ['Bâtir une société inclusive et solidaire où la santé mentale est un droit pour tous.', 'Chaque personne doit pouvoir accéder à l’écoute, à l’éducation et à l’accompagnement sans stigmatisation.', 'La santé mentale a sa place dans les politiques de développement.'] },
    { modele: 'about-4', ancre: 'axes', titres: ['Nos axes d’intervention'], textes: ['Notre action couvre le traumatisme et la résilience, la dépression, l’anxiété, le stress, les addictions, la prévention du suicide et la lutte contre la discrimination. Nous abordons aussi la santé des jeunes, le travail, l’éducation, le handicap, la migration, le climat et les droits en santé mentale.'] },
    { modele: 'about-5', ancre: 'valeurs', titres: ['Nos valeurs'], textes: ['Empathie et confidentialité', 'Écouter avec attention et respecter les informations confiées.', 'Bienveillance et inclusion', 'Accueillir chaque personne avec soin et favoriser l’accès de tous.', 'Respect et engagement', 'Reconnaître la dignité de chacun et agir avec responsabilité.', 'Solidarité et égalité', 'Soutenir les communautés et défendre les mêmes droits.', 'Intégrité et diversité', 'Agir avec honnêteté et valoriser les différences.'] },
    { modele: 'who-we-are-1', ancre: 'equipe', titres: ['Notre équipe'], visuel: visuels.ecoute },
    { modele: 'about-6', textes: ['Découvrez nos actions ou proposez une collaboration avec SOS SMB.'], actions: [contact], visuel: visuels.groupe },
  ],
  '/programmes': [
    { modele: 'depression-treatment-0', titres: ['Nos programmes'], textes: ['Écoute, prévention, formation et orientation pour les personnes et les communautés.'], visuel: visuels.accueil },
    { modele: 'depression-treatment-1', ancre: 'soutien', textes: ['Écoute et soutien psychologique', 'Les personnes en difficulté, leurs proches et les aidants peuvent demander un premier échange.', 'Orientation', 'Selon les besoins, SOS SMB peut orienter vers un professionnel ou un service adapté.'], visuel: visuels.ecoute },
    { modele: 'depression-treatment-2', ancre: 'prevention', titres: ['Sensibilisation et prévention'], textes: ['Des échanges et des ressources aident à comprendre les difficultés psychologiques.', 'Les actions de prévention abordent notamment le stress, les émotions et la stigmatisation.', 'Elles s’adressent aux jeunes, aux familles et aux communautés.'] },
    { modele: 'depression-treatment-3', textes: ['Vous souhaitez demander un accompagnement ou organiser une action de sensibilisation ?'], actions: [contact], visuel: visuels.groupe },
    { modele: 'depression-treatment-4', ancre: 'formation', titres: ['Formation et ressources'], visuel: visuels.formation },
    { modele: 'depression-treatment-5', titres: ['Renforcer les capacités'], textes: ['SOS SMB propose des ateliers pratiques, des conférences et des échanges.', 'Les établissements scolaires et universitaires peuvent proposer un thème.', 'Les professionnels et les acteurs communautaires peuvent également solliciter une formation.', 'Indiquez le public, le lieu et les disponibilités souhaitées.'], actions: [action('Demander une formation', '/contact?motif=formation')] },
    { modele: 'depression-treatment-6', ancre: 'communautes', titres: ['Actions communautaires'], textes: ['Mobiliser les foyers, les centres d’accueil et les communautés autour du bien-être mental.'], actions: [contact], visuel: visuels.atelier },
    { modele: 'depression-treatment-7', ancre: 'publics', textes: ['Nos actions concernent les enfants, les jeunes, les adultes, les personnes âgées, les familles, les milieux scolaires et professionnels, ainsi que les personnes vulnérables ou en situation de handicap.'], actions: [contact], visuel: visuels.jeunesse },
    { modele: 'depression-treatment-8' },
    { modele: 'scaling-through-partnerships-2', ancre: 'partenariats', titres: ['Partenariats et plaidoyer'], textes: ['SOS SMB collabore avec les professionnels, les institutions et les organisations.', 'Les partenariats soutiennent la prévention et les ressources éducatives.', 'La recherche et le plaidoyer contribuent à intégrer la santé mentale aux politiques publiques.', 'Les institutions peuvent proposer une collaboration ou une formation.', 'Les bénévoles peuvent partager leurs compétences et leurs disponibilités.', 'Contactez-nous pour présenter votre proposition.'], visuel: visuels.groupe },
    { modele: 'strongminds-faqs-1', ancre: 'faq', textes: ['Comment demander un soutien ?', 'Puis-je contacter SOS SMB pour un proche ?', 'Comment organiser un atelier ?', 'Comment devenir bénévole ?'], actions: [contact] },
  ],
  '/ressources': [
    { modele: 'why-mental-health-0', titres: ['S’informer'], visuel: visuels.ecoute },
    { modele: 'why-mental-health-1', textes: ['Comprendre la santé mentale', 'Elle concerne notre équilibre psychologique et nos relations.', 'Elle évolue avec les circonstances de la vie.', 'Parler de ses difficultés peut faciliter la recherche de soutien.', 'Découvrez les repères proposés par SOS SMB.'], visuel: visuels.groupe },
    { modele: 'why-mental-health-4', titres: ['Prévention et soutien'], textes: ['Des échanges respectueux et des liens de confiance peuvent aider à demander du soutien.', 'Les ressources ci-dessous proposent des pistes pour les jeunes, les familles et le monde du travail.'] },
    { modele: 'why-mental-health-5', textes: ['Pour parler directement à l’association, appelez le 670 069 084 ou le 691 301 464.'], actions: [contact], visuel: visuels.ecoute },
    { modele: 'evidence-2', titres: ['Bibliothèque de ressources', 'Articles, guides et outils'], textes: ['Comprendre', 'Prévention', 'Soutien', 'Jeunesse et travail', 'Bien-être et santé mentale'] },
  ],
  '/don': [
    { modele: 'donate-0', titres: ['Faire un don'], textes: ['Soutenez les actions de sensibilisation, de formation et d’accompagnement de SOS SMB.'], visuel: visuels.groupe },
    { modele: 'donate-1', textes: ['Votre contribution aide l’association à développer des ressources et des actions de terrain.'], actions: [action('Choisir un montant', '#montants')] },
    { modele: 'donate-2', ancre: 'montants', titres: ['Don par Mobile Money'], textes: ['Choisissez un montant et vérifiez les coordonnées du bénéficiaire auprès de SOS SMB.'] },
    { modele: 'donate-3', textes: ['Conservez votre reçu et transmettez-le à l’association par WhatsApp ou e-mail.'], actions: [contact] },
    { modele: 'donate-4', ancre: 'transparence', titres: ['Comment votre don peut contribuer', 'Préparer des guides', 'Organiser des ateliers', 'Soutenir l’écoute', 'Former les acteurs locaux', 'Développer des outils', 'Contribuer à la prévention'], textes: ['Les contributions soutiennent les besoins de l’association.', 'Des livrets et guides facilitent la sensibilisation.', 'Les ateliers permettent de partager des repères pratiques.', 'L’écoute et l’orientation font partie des actions de SOS SMB.', 'Les formations renforcent les capacités des communautés.', 'Des outils accessibles aident à parler de santé mentale.', 'Les besoins évoluent selon les projets.', 'L’association peut préciser l’affectation des contributions.', 'Vérifiez toujours le bénéficiaire avant un transfert.', 'Contactez-nous pour toute question.', 'Un reçu facilite le suivi de votre don.'], actions: [contact] },
    { modele: 'donate-6', textes: ['Pour toute question sur un don, contactez SOS SMB.', 'Nous pouvons vous communiquer les coordonnées officielles.'], actions: [action('Poser une question', '/contact?motif=don')] },
  ],
  '/contact': [
    { modele: 'contact-0', titres: ['Contact'] },
    { modele: 'contact-1' },
    { modele: 'contact-2', titres: ['Nous joindre', 'Urgence', 'WhatsApp', 'E-mail', 'Localisation'], textes: ['Choisissez le moyen de contact qui vous convient.', 'Ligne disponible 24 h/24 et 7 j/7.', '670 069 084 ou 691 301 464.', 'Écrivez au 670 069 084.', 'sos.smb5@gmail.com', 'Yaoundé, Cameroun.', 'Pour un rendez-vous, confirmez les horaires auprès de l’association.', 'En cas d’urgence, privilégiez le téléphone.'] },
  ],
  '/confidentialite': [
    { modele: 'strongminds-privacy-policy-0', titres: ['Politique de confidentialité'], textes: ['Cette page explique l’utilisation des informations que vous partagez avec SOS SMB.', 'Données de contact', 'Le formulaire recueille votre nom, votre e-mail, le sujet et le message. Le téléphone est facultatif.', 'Ces données servent à traiter votre demande.', 'Évitez de transmettre des dossiers médicaux ou des informations concernant des tiers.', 'Services externes', 'WhatsApp et les réseaux sociaux appliquent leurs propres règles de confidentialité.', 'Vos demandes', 'Pour demander l’accès, la correction ou la suppression de vos informations, écrivez à sos.smb5@gmail.com.'], actions: [contact] },
  ],
  '/mentions-legales': [
    { modele: 'strongminds-privacy-policy-0', titres: ['Mentions légales'], textes: ['SOS Santé Mentale et Bien-Être pour Tous est une association camerounaise basée à Yaoundé.', 'Association éditrice', 'Enregistrement n° 000926/RDA/JO6/SAAJP/BAPP.', 'Association régie par la loi n° 90/053 du 19 décembre 1990 portant sur la liberté d’association.', 'Publication du site', 'Les contenus institutionnels sont publiés sous la responsabilité de SOS SMB.', 'Le site a été conçu avec le concours bénévole de Levasseur Dially.', 'Contact', 'sos.smb5@gmail.com'], actions: [action('Politique de confidentialité', '/confidentialite')] },
  ],
};
