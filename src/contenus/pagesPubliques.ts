import type { Article } from '../services/modeles';
import { exemples } from './exemples';

export const contenus = exemples((fr) => fr);
export const categories = [
  'Comprendre',
  'Prévention',
  'Soutien',
  'Jeunesse',
  'Travail',
  'Santé mentale',
  'Bien-être',
];

const ressourcesComplementaires = [
  {
    id: 'comprendre-sante-mentale',
    categorie: 'Comprendre',
    titre: 'Comprendre la santé mentale',
    resume: 'Des repères pour parler de santé mentale au quotidien.',
    paragraphes: [
      'La santé mentale concerne notre équilibre psychologique et notre manière de vivre nos relations, nos activités et les difficultés du quotidien. Elle évolue au fil de la vie et de notre environnement.',
      'Mettre des mots sur ce que l’on ressent peut aider à demander du soutien. Un professionnel de santé peut accompagner une personne lorsque ses difficultés persistent ou perturbent sa vie quotidienne.',
    ],
  },
  {
    id: 'prevenir-isolement',
    categorie: 'Prévention',
    titre: 'Prévenir l’isolement',
    resume: 'Des pistes pour maintenir des liens et demander de l’aide.',
    paragraphes: [
      'Une conversation régulière, une activité partagée ou un message peuvent entretenir les liens. Demandez à la personne ce qui lui conviendrait et respectez son rythme.',
      'Si vous vous sentez isolé, vous pouvez contacter une personne de confiance ou demander à SOS SMB de vous orienter vers un soutien adapté.',
    ],
  },
  {
    id: 'sante-mentale-stigmatisation',
    categorie: 'Santé mentale',
    titre: 'Parler de la stigmatisation',
    resume: 'Favoriser le respect dans les échanges sur la santé mentale.',
    paragraphes: [
      'Les préjugés peuvent rendre plus difficile la recherche de soutien. Une personne mérite d’être écoutée avec respect, quelle que soit sa situation.',
      'Privilégiez un langage respectueux, évitez les étiquettes et demandez l’accord de la personne avant de partager son histoire.',
    ],
  },
];

export const ressources = [
  ...ressourcesComplementaires,
  ...contenus.ressources.map((r) => ({
    ...r,
    categorie: r.id === 'ecouter' ? 'Bien-être' : r.categorie,
  })),
];

// Le récit de fondation est documenté. Les autres textes sont des informations pratiques.
export const actualites = [
  contenus.actualites[0],
  {
    id: 'rencontres-jeunesse',
    categorie: 'Jeunesse',
    titre: 'Sensibiliser les jeunes en milieu scolaire',
    resume: 'Découvrez comment proposer une rencontre autour de la santé mentale.',
    paragraphes: [
      'SOS SMB mène des actions de sensibilisation et d’éducation dans les milieux scolaires et universitaires. Les échanges peuvent aborder le stress, les émotions et les relations.',
      'Un établissement intéressé peut contacter l’association en précisant le public, le thème et les disponibilités souhaitées.',
    ],
  },
  contenus.actualites[2],
];

export function tempsLecture(texte: Pick<Article, 'titre' | 'resume' | 'paragraphes'>) {
  const mots = [texte.titre, texte.resume, ...(texte.paragraphes || [])]
    .join(' ')
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(mots / 200));
}

export function filtrerPublications(publications: Article[], recherche = '', categorie = '') {
  const normaliser = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  const terme = normaliser(recherche.trim());
  return publications.filter(
    (p) =>
      (!categorie || p.categorie === categorie) &&
      (!terme ||
        normaliser([p.titre, p.resume, p.categorie, ...(p.paragraphes || [])].join(' ')).includes(
          terme,
        )),
  );
}
