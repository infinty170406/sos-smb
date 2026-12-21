import { useState, useEffect, type ReactNode } from 'react';
import { Link, useLocation, matchPath } from 'react-router-dom';
import { DocumentSite } from '../site/DocumentSite';
import { Texte } from '../composants/Sections';
import { contenus, actualites, ressources } from '../contenus/pagesPubliques';
import type { Chemin } from '../contenus/metadonnees';
import { chargerContenus, demonstration } from '../services/api';
import type { Contenus } from '../services/modeles';
import { Association } from './Association';
import { Programmes } from './Programmes';
import { Actualites, Ressources } from './Bibliotheque';
import { Don } from './Don';
import { NousJoindre } from './NousJoindre';
import { Informations } from './Informations';
import { PublicationActions } from '../fonctionnalites/PublicationActions';
import '../styles/pages.css';

function useContenus() {
  const [donnees, definirDonnees] = useState<Contenus>({ ...contenus, actualites, ressources });
  const [chargement, definirChargement] = useState(!demonstration);
  const [erreur, definirErreur] = useState(false);
  useEffect(() => {
    if (demonstration) return;
    const controleur = new AbortController();
    chargerContenus('fr', controleur.signal)
      .then(definirDonnees)
      .catch(() => {
        if (!controleur.signal.aborted) definirErreur(true);
      })
      .finally(() => {
        if (!controleur.signal.aborted) definirChargement(false);
      });
    return () => controleur.abort();
  }, []);
  return { donnees, chargement, erreur };
}

export function InterfacesPubliques() {
  const { donnees, chargement, erreur } = useContenus();
  const { pathname } = useLocation();
  const chemin = pathname.replace(/\/$/, '');
  const rubriques: Record<Exclude<Chemin, '/'>, ReactNode> = {
    '/association': <Association donnees={donnees} />,
    '/programmes': <Programmes intro={donnees.textes.programmes} />,
    '/actualites': <Actualites donnees={donnees} />,
    '/ressources': <Ressources donnees={donnees} />,
    '/don': <Don intro={donnees.textes.don} />,
    '/contact': <NousJoindre donnees={donnees} />,
    '/mentions-legales': <Informations intro={donnees.textes['mentions-legales']} />,
    '/confidentialite': <Informations prive intro={donnees.textes.confidentialite} />,
  };
  const route = matchPath('/:type/:id', chemin)?.params;
  const type = route?.type;
  const catalogue = type === 'ressources' || type === 'actualites' ? type : undefined;
  const publication = catalogue && donnees[catalogue].find((p) => p.id === route?.id);
  if (catalogue && chargement) return <main role="status">Chargement de la publication…</main>;
  const page = rubriques[chemin as keyof typeof rubriques];
  return (
    <DocumentSite publication={publication} introuvable={!page && !publication}>
      {erreur && <p role="status">Les contenus actualisés sont momentanément indisponibles.</p>}
      {page ||
        (catalogue && publication ? (
          <>
            <Texte compact>
              <h1>{publication.titre}</h1>
              <p>{publication.resume}</p>
              {publication.paragraphes.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Texte>
            <PublicationActions key={chemin} publication={publication} type={catalogue} />
          </>
        ) : (
          <Texte compact>
            <h1>Page introuvable</h1>
            <Link className="button button-green" to="/">
              Retour à l’accueil
            </Link>
          </Texte>
        ))}
    </DocumentSite>
  );
}
