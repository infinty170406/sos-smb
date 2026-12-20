import { choisirPhotographie } from './photographies';
const programmes = [
  [
    'Écoute et soutien',
    'Accompagner les personnes, les familles et les aidants.',
    '/programmes#soutien',
  ],
  ['Prévention', 'Sensibiliser les jeunes et les communautés.', '/programmes#prevention'],
  [
    'Formation',
    'Renforcer les capacités des professionnels et des acteurs locaux.',
    '/programmes#formation',
  ],
  ['Partenariats', 'Développer des actions avec les institutions.', '/programmes#partenariats'],
];
const utilisees = new Map<string, number>();
export const cartesProgrammes = programmes.map(([titre, resume, vers], index) => ({
  titre,
  resume,
  vers,
  image: choisirPhotographie(titre + ' ' + resume, utilisees, index),
}));
