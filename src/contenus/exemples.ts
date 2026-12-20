import type { Contenus, Traduire } from '../services/modeles';

// Contenus de démonstration fondés sur les documents institutionnels.
// Aucun événement futur, témoignage ou chiffre d’impact n’est simulé.
export function exemples(t: Traduire): Contenus {
  const ecoute = '/images/pexels/ecoute-01.webp';
  const groupe = '/images/pexels/communaute-03.webp';
  return {
    textes: {},
    temoignages: [],
    equipe: [
      {
        nom: 'F. Kloran Sardou Ukpong',
        fonction: t('Président de l’association', 'Association president'),
      },
    ],
    galerie: [
      {
        image: groupe,
        legende: t('Illustration d’un groupe de discussion', 'Illustration of a discussion group'),
      },
      {
        image: ecoute,
        legende: t(
          'Illustration d’un moment d’écoute',
          'Illustration of a supportive conversation',
        ),
      },
    ],
    actualites: [
      {
        id: 'mont-eloumden',
        categorie: t('Association', 'Association'),
        image: groupe,
        titre: t(
          'Au mont Eloumden, les premiers pas de SOS SMB',
          'How SOS SMB began on Mount Eloumden',
        ),
        resume: t(
          'À Yaoundé, une randonnée entre étudiants a donné naissance à une association.',
          'In Yaoundé, a student hike led to the creation of an association.',
        ),
        paragraphes: [
          t(
            'En mai 2020, à l’approche des examens, un groupe de jeunes se retrouve au mont Eloumden. L’idée de cette sortie est de changer de cadre pour parler du stress et des émotions qui accompagnent la fin de l’année scolaire.',
            'In May 2020, as exams approached, a group of young people met on Mount Eloumden. The outing offered a change of setting to discuss feelings and the pressures of the school year.',
          ),
          t(
            'À l’initiative de Kloran Sardou Ukpong, alors étudiant en psychologie à l’Université de Yaoundé I, le groupe poursuit ses échanges. Cette première expérience pose les bases de l’association SOS Santé Mentale et Bien-Être pour Tous.',
            'Led by Kloran Sardou Ukpong, then a psychology student at the University of Yaoundé I, the group kept meeting. These first conversations laid the foundations of SOS Mental Health and Well-Being for All.',
          ),
        ],
      },
      {
        id: 'parole-aux-jeunes',
        categorie: t('Jeunesse', 'Youth'),
        image: ecoute,
        titre: t(
          'Donner la parole aux jeunes dans les écoles',
          'Giving young people a voice in schools',
        ),
        resume: t(
          'Ateliers, rencontres et échanges autour du quotidien des élèves et des étudiants.',
          'Workshops and conversations about everyday life at school and university.',
        ),
        paragraphes: [
          t(
            'Parler des examens, des relations avec les autres ou du passage à l’université peut être difficile. Les actions de sensibilisation proposées par SOS SMB donnent aux jeunes un espace pour poser leurs questions.',
            'It can be difficult to talk about exams, relationships or starting university. SOS SMB outreach gives young people a space to ask questions.',
          ),
          t(
            'Les établissements intéressés peuvent décrire leur public, leurs disponibilités et le thème souhaité dans le formulaire de contact en choisissant « Formation ».',
            'Interested schools can select “Training” in the contact form and describe their audience, availability and topic.',
          ),
        ],
      },
      {
        id: 'agir-ensemble',
        categorie: t('Engagement', 'Community'),
        titre: t(
          'Comment participer à la vie de SOS SMB ?',
          'How can you get involved with SOS SMB?',
        ),
        resume: t(
          'Des supports pédagogiques aux ateliers de terrain, découvrez les besoins de l’association.',
          'From learning materials to workshops, discover what the association needs.',
        ),
        paragraphes: [
          t(
            'Aider à préparer un livret, animer une rencontre ou mettre une salle à disposition sont trois façons de contribuer. L’association recherche aussi des partenaires dans les communautés et les milieux professionnels.',
            'Preparing a booklet, hosting a conversation or providing a meeting room are three ways to contribute. The association also seeks community and workplace partners.',
          ),
          t(
            'Précisez dans votre message vos compétences, votre ville et le temps que vous pourriez consacrer à l’association.',
            'Tell us about your skills, your city and how much time you could offer.',
          ),
        ],
      },
    ],
    ressources: [
      {
        id: 'premier-contact',
        categorie: t('Soutien', 'Support'),
        titre: t('Préparer un premier échange avec SOS SMB', 'Preparing to talk to SOS SMB'),
        resume: t(
          'Choisir comment nous joindre et ce que vous souhaitez partager.',
          'Choose how to reach us and what to share.',
        ),
        paragraphes: [
          t(
            'Vous pouvez commencer par une phrase simple, par exemple « Je voudrais parler à quelqu’un » ou « Je cherche une information pour un proche ». Vous choisissez les détails que vous souhaitez partager.',
            'You can start with “I would like to speak with someone” or “I am looking for information for someone close to me.” You decide which details to share.',
          ),
          t(
            'Pour parler directement à l’équipe, utilisez le bouton d’aide. Sur le formulaire, indiquez seulement comment vous recontacter et la nature de votre demande.',
            'Use the help button to speak directly to the team. On the form, tell us only how to reach you and what your question is about.',
          ),
        ],
      },
      {
        id: 'ecouter',
        categorie: t('Bien-être', 'Well-being'),
        titre: t('Faire de la place à la parole', 'Making space for conversation'),
        resume: t(
          'Quelques pistes pour ouvrir une conversation avec un proche.',
          'Ways to start a conversation with someone close to you.',
        ),
        paragraphes: [
          t(
            'Choisissez un moment calme et demandez à votre proche s’il souhaite parler. Une question ouverte lui laisse le choix de ce qu’il souhaite raconter.',
            'Find a quiet moment and ask whether the other person would like to talk. An open question allows them to decide what they want to share.',
          ),
          t(
            'Avant de proposer des solutions, demandez ce qui lui serait utile. Il peut simplement souhaiter être écouté. Respectez son choix de reprendre la discussion plus tard.',
            'Before suggesting solutions, ask what would be useful. They may simply want someone to listen. Respect their choice to continue the conversation later.',
          ),
        ],
      },
      {
        id: 'atelier',
        categorie: t('Jeunesse', 'Youth'),
        titre: t('Organiser une rencontre dans son établissement', 'Organising a school workshop'),
        resume: t(
          'Une liste de questions à préparer avant de proposer un atelier.',
          'Questions to consider before requesting a workshop.',
        ),
        paragraphes: [
          t(
            'Qui souhaitez-vous réunir ? Quel thème intéresse le groupe ? Prévoyez un lieu accessible, une durée adaptée, un adulte référent et un temps pour les questions.',
            'Who will attend? What topics matter to the group? Plan an accessible venue, an appropriate duration, an adult contact and time for questions.',
          ),
          t(
            'Contactez SOS SMB avec le nom de votre établissement, la ville et quelques dates possibles. Évitez de transmettre des données personnelles sur des élèves.',
            'Contact SOS SMB with the school name, city and possible dates. Please do not share personal details about students.',
          ),
        ],
      },
      {
        id: 'travail',
        categorie: t('Travail', 'Work'),
        titre: t('Proposer un temps d’échange au travail', 'Starting a conversation at work'),
        resume: t(
          'Définir un cadre de discussion avec ses collègues.',
          'Agree on ground rules with colleagues.',
        ),
        paragraphes: [
          t(
            'Avant une rencontre, précisez son but et le caractère volontaire de la participation. Chacun doit pouvoir écouter sans prendre la parole.',
            'Before meeting, explain its purpose and make participation optional. Everyone should be able to listen without speaking.',
          ),
          t(
            'Pour inviter l’association, indiquez le nombre de participants, le thème, le lieu et les besoins d’accessibilité dans votre demande.',
            'To invite the association, include the number of participants, topic, location and accessibility needs in your request.',
          ),
        ],
      },
    ],
  };
}
