import { useEffect, useState, type ReactNode } from 'react';
import { Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ModelePage } from '../site/ModelePage';
import { pagesReference, type SectionReference } from '../contenus/textesInterfaces';
import { choisirPhotographie } from '../contenus/photographies';
import {
  Carrousel,
  Catalogue,
  Contact,
  Don,
  Equipe,
  Galerie,
  Questions,
  PublicationActions,
  Reseaux,
  Temoignages,
  donneesInitiales,
  type DonneesPubliques,
} from './ComposantsInterfaces';
import { chargerContenus, demonstration } from '../services/api';
import '../styles/pages.css';

const titresPages: Record<string, string> = {
  '/association': 'Qui sommes-nous',
  '/programmes': 'Nos programmes',
  '/actualites': 'Actualités',
  '/ressources': 'S’informer',
  '/don': 'Faire un don',
  '/contact': 'Contact',
  '/mentions-legales': 'Mentions légales',
  '/confidentialite': 'Politique de confidentialité',
};
const galerie: SectionReference[] = [
  {
    modele: 'about-1',
    ancre: 'galerie',
    titres: ['Galerie'],
    textes: ['Illustrations et images publiées par SOS SMB.'],
  },
  { modele: 'multimedia-1' },
];
const archive = (titre: string): SectionReference => ({ modele: 'archive', titres: [titre] });
const bannieres = new Map([
  ['/association', '/images/pexels/communaute-03.webp'],
  ['/programmes', '/images/pexels/ecoute-03.webp'],
  ['/ressources', '/images/pexels/formation-04.webp'],
  ['/don', '/images/pexels/communaute-08.webp'],
  ['/contact', '/images/pexels/ecoute-02.webp'],
]);

function EnveloppeArticle({ children }: { children: ReactNode }) {
  return (
    <div id="content-wrapper">
      <div className="content">
        <article className="entry entry-single">
          <div className="entry-content">{children}</div>
        </article>
      </div>
    </div>
  );
}

function PageStructuree({ chemin, donnees }: { chemin: string; donnees: DonneesPubliques }) {
  const utilisations = new Map<string, number>();
  const banniere = bannieres.get(chemin);
  if (banniere) utilisations.set(banniere, 1);
  const type = chemin === '/ressources' ? 'ressources' : 'actualites';
  const slots: Record<string, ReactNode> = {
    equipe: <Equipe equipe={donnees.equipe} />,
    faq: <Questions />,
    contact: <Contact />,
    don: <Don />,
    galerie: <Galerie galerie={donnees.galerie} />,
    carrousel: <Carrousel />,
    catalogue: <Catalogue type={type} donnees={donnees} />,
    temoignages: <Temoignages temoignages={donnees.temoignages} />,
  };
  function rendreSection(section: SectionReference, index: number) {
    const sujet = [titresPages[chemin], ...(section.titres || []), ...(section.textes || [])].join(
      ' ',
    );
    const contenu = {
      ...section,
      visuel: index === 0 && banniere ? banniere : choisirPhotographie(sujet, utilisations, index),
    };
    const cleTexte = chemin.slice(1);
    if (index === 0 && donnees.textes[cleTexte]) {
      if (chemin === '/contact' || chemin === '/mentions-legales' || chemin === '/confidentialite')
        contenu.textes = [donnees.textes[cleTexte], ...(section.textes || []).slice(1)];
      else contenu.textes = [donnees.textes[cleTexte], ...(section.textes || []).slice(1)];
    }
    return <ModelePage key={section.modele + index} contenu={contenu} slots={slots} />;
  }
  if (chemin === '/actualites')
    return (
      <>
        <ModelePage contenu={archive('Actualités')} slots={slots} />
        <div className="entry-content">{galerie.map(rendreSection)}</div>
      </>
    );
  return (
    <>
      <EnveloppeArticle>
        {['/programmes', '/don', '/ressources'].includes(chemin) && (
          <h1 className="tw:sr-only">{titresPages[chemin]}</h1>
        )}
        {(pagesReference[chemin] || []).map(rendreSection)}
        {chemin === '/ressources' && (
          <ModelePage contenu={archive('Bibliothèque de ressources')} slots={slots} secondaire />
        )}
        {chemin === '/contact' && (
          <div className="container container-small">
            <Reseaux />
          </div>
        )}
        {['/mentions-legales', '/confidentialite'].includes(chemin) && (
          <div className="container container-small">
            <a className="button button-green" href="mailto:sos.smb5@gmail.com">
              Contacter SOS SMB
            </a>
          </div>
        )}
      </EnveloppeArticle>
    </>
  );
}

function Publication({
  type,
  donnees,
}: {
  type: 'actualites' | 'ressources';
  donnees: DonneesPubliques;
}) {
  const { id } = useParams();
  const publication = donnees[type].find((p) => p.id === id);
  if (!publication) return <Introuvable />;
  return (
    <EnveloppeArticle>
      <ModelePage
        contenu={{
          modele: 'strongminds-privacy-policy-0',
          titres: [publication.titre],
          textes: [publication.resume, ...publication.paragraphes],
        }}
      />
      <PublicationActions key={publication.id} publication={publication} type={type} />
    </EnveloppeArticle>
  );
}

function Introuvable() {
  return (
    <EnveloppeArticle>
      <ModelePage
        contenu={{
          modele: 'contact-0',
          titres: ['Page introuvable'],
        }}
      />
    </EnveloppeArticle>
  );
}

export function InterfacesPubliques() {
  const [donnees, definirDonnees] = useState<DonneesPubliques>(donneesInitiales);
  const [avertissement, definirAvertissement] = useState('');
  const { pathname, search } = useLocation();
  useEffect(() => {
    if (demonstration) return;
    const controleur = new AbortController();
    chargerContenus('fr', controleur.signal)
      .then(definirDonnees)
      .catch(() => {
        if (!controleur.signal.aborted)
          definirAvertissement('Les contenus actualisés sont momentanément indisponibles.');
      });
    return () => controleur.abort();
  }, []);
  return (
    <main id="main" className="sos-reference tw:block" tabIndex={-1}>
      {avertissement && <p role="status">{avertissement}</p>}
      <Routes>
        {Object.keys(titresPages).map((chemin) => (
          <Route
            key={chemin}
            path={chemin}
            element={
              <PageStructuree
                key={chemin + (chemin === '/contact' ? search : '')}
                chemin={chemin}
                donnees={donnees}
              />
            }
          />
        ))}
        <Route
          path="/actualites/:id"
          element={<Publication key={pathname} type="actualites" donnees={donnees} />}
        />
        <Route
          path="/ressources/:id"
          element={<Publication key={pathname} type="ressources" donnees={donnees} />}
        />
        <Route path="*" element={<Introuvable />} />
      </Routes>
    </main>
  );
}
