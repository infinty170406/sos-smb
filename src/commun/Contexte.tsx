import { traductions, type CleTraduction } from '../contenus/traductions';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import type { Langue, Contenus, CoordonneesPubliques } from '../services/modeles';
import { chargerContenus, demonstration } from '../services/api';
import { exemples } from '../contenus/exemples';
import { coordonneesLocales } from '../contenus/association';

interface EtatSite {
  langue: Langue;
  changerLangue: (choix: Langue) => void;
  t: (cle: CleTraduction) => string;
  contenus: Contenus;
  coordonnees: CoordonneesPubliques;
  montrerAide: () => void;
  chargement: boolean;
  erreur: boolean;
  reessayer: () => void;
}
const Contexte = createContext<EtatSite | null>(null);
export function utiliserSite() {
  const valeur = useContext(Contexte);
  if (!valeur) throw new Error('Le contexte du site est absent.');
  return valeur;
}

function langueInitiale(): Langue {
  try {
    return localStorage.getItem('langue') === 'en' ? 'en' : 'fr';
  } catch {
    return 'fr';
  }
}

const vide: Contenus = {
  actualites: [],
  ressources: [],
  galerie: [],
  equipe: [],
  temoignages: [],
  textes: {},
};
export function Fournisseur({
  children,
  montrerAide,
}: {
  children: ReactNode;
  montrerAide: () => void;
}) {
  const [langue, changerLangue] = useState(langueInitiale);
  const t = (cle: CleTraduction) => traductions[cle][langue];
  const [tentative, relancer] = useState(0);
  const [distants, recevoir] = useState<{ langue: Langue; donnees: Contenus } | null>(null);
  const [erreur, signalerErreur] = useState(false);
  const locaux = useMemo(
    () => (demonstration ? exemples((fr, en) => (langue === 'fr' ? fr : en)) : vide),
    [langue],
  );
  useEffect(() => {
    document.documentElement.lang = langue;
    try {
      localStorage.setItem('langue', langue);
    } catch {
      /* Le choix reste actif en mémoire. */
    }
    if (demonstration) return;
    const controleur = new AbortController();
    signalerErreur(false);
    chargerContenus(langue, controleur.signal)
      .then((donnees) => {
        if (!controleur.signal.aborted) recevoir({ langue, donnees });
      })
      .catch(() => {
        if (!controleur.signal.aborted) signalerErreur(true);
      });
    return () => controleur.abort();
  }, [langue, tentative]);
  const contenus = distants?.langue === langue ? distants.donnees : locaux;
  const chargement = !demonstration && contenus === vide && !erreur;
  return (
    <Contexte.Provider
      value={{
        langue,
        changerLangue,
        t,
        contenus,
        coordonnees: contenus.coordonnees ?? coordonneesLocales,
        montrerAide,
        erreur,
        chargement,
        reessayer: () => relancer((n) => n + 1),
      }}
    >
      {children}
    </Contexte.Provider>
  );
}

export function utiliserTitre(titre: string, description: string) {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = titre + ' | SOS SMB';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [titre, description, pathname]);
}
