export type Langue = 'fr' | 'en';
export type Traduire = (francais: string, anglais: string) => string;

export interface Article {
  id: string;
  titre: string;
  categorie: string;
  resume: string;
  paragraphes: string[];
  image?: string;
  date?: string;
  mentions?: number;
}
export interface Photo {
  image: string;
  legende: string;
}
export interface Membre {
  nom: string;
  fonction: string;
  image?: string;
}
export interface Temoignage {
  auteur: string;
  texte: string;
}
export interface Contenus {
  actualites: Article[];
  ressources: Article[];
  galerie: Photo[];
  equipe: Membre[];
  temoignages: Temoignage[];
  textes: Record<string, string>;
  coordonnees?: CoordonneesPubliques;
}
export interface Message {
  nom: string;
  courriel: string;
  telephone: string;
  sujet: string;
  message: string;
  urgent: boolean;
  consentement: boolean;
}

export interface CoordonneesPubliques {
  telephones: string[];
  courriels: string[];
  whatsapp: string;
  adresse: string;
}
