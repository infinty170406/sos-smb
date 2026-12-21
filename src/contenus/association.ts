import type { CoordonneesPubliques } from '../services/modeles';
export const telephones = ['670 069 084', '691 301 464'];
export const appel = (numero: string) => 'tel:+237' + numero.replaceAll(' ', '');
export const whatsapp = /^https:\/\/wa\.me\/2376\d{8}$/.test(import.meta.env.VITE_WHATSAPP)
  ? import.meta.env.VITE_WHATSAPP
  : 'https://wa.me/237670069084';
export const courriels = (
  import.meta.env.VITE_COURRIELS || 'sos.smb5@gmail.com,sos.smb.officiel@gmail.com'
)
  .split(',')
  .map((adresse: string) => adresse.trim())
  .filter((adresse: string) => /^[^\s@<>?&]+@[^\s@<>?&]+\.[a-z]{2,}$/i.test(adresse)) as string[];
if (!courriels.length) courriels.push('sos.smb5@gmail.com');
export const contactTechnique = import.meta.env.VITE_CONTACT_TECHNIQUE ?? 'levisdially@gmail.com';
export const reseaux = Object.entries({
  Facebook: import.meta.env.VITE_FACEBOOK,
  LinkedIn: import.meta.env.VITE_LINKEDIN,
  TikTok: import.meta.env.VITE_TIKTOK,
}).filter(([, lien]) => /^https:\/\//.test(lien));

export interface Operateur {
  nom: string;
  numero: string;
  beneficiaire: string;
}

export function verifierOperateur(nom: string, valeur = '', titulaire = ''): Operateur[] {
  const numero = valeur.replace(/\s/g, '').replace(/^\+237/, '');
  if (!/^6\d{8}$/.test(numero) || !titulaire.trim()) return [];
  return [{ nom, numero, beneficiaire: titulaire.trim() }];
}

const env = import.meta.env;
export const operateurs = [
  ...verifierOperateur('MTN Mobile Money', env.VITE_DON_MTN, env.VITE_BENEFICIAIRE_MTN),
  ...verifierOperateur('Orange Money', env.VITE_DON_ORANGE, env.VITE_BENEFICIAIRE_ORANGE),
];

export const coordonneesLocales: CoordonneesPubliques = {
  telephones,
  courriels,
  whatsapp,
  adresse: 'Tam-Tam, Biyem-Assi, Yaoundé, Cameroun',
};
