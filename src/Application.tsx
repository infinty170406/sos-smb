import { Catalogue } from './publications/Catalogue';
import { Association } from './pages/Association';
import { Programmes } from './pages/Programmes';
import { Contact } from './pages/Contact';
import { Don } from './pages/Don';
import { Mentions, Confidentialite } from './pages/Informations';
import './styles/pages.css';
import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Fournisseur, utiliserSite } from './commun/Contexte';
import { Navigation, PiedPage } from './commun/Navigation';
import { Coordonnees, Fenetre, Page, LienFleche } from './commun/Elements';
import { Accueil } from './pages/Accueil';
import './styles/commun.css';

function Introuvable() {
  const { t } = utiliserSite();
  return (
    <Page
      titre={t('Page introuvable', 'Page not found')}
      intro={t('Vérifiez l’adresse ou revenez à l’accueil.', 'Check the address or return home.')}
    >
      <LienFleche vers="/">{t('Retour à l’accueil', 'Back home')}</LienFleche>
    </Page>
  );
}
function Site({ aide, fermer }: { aide: boolean; fermer: () => void }) {
  const { t, erreur, chargement, reessayer } = utiliserSite();
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
    document.getElementById('contenu')?.focus({ preventScroll: true });
  }, [pathname, hash]);
  return (
    <>
      <Navigation />
      <main id="contenu" tabIndex={-1} className="outline-none">
        {erreur && (
          <div className="p-4 bg-creme text-center" role="alert">
            {t('Certains contenus sont indisponibles.', 'Some content is unavailable.')}{' '}
            <button className="lien" onClick={reessayer}>
              {t('Réessayer', 'Try again')}
            </button>
          </div>
        )}
        {chargement && (
          <p className="sr-only" role="status">
            {t('Chargement…', 'Loading…')}
          </p>
        )}
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/don" element={<Don />} />
          <Route path="/mentions-legales" element={<Mentions />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          <Route path="/association" element={<Association />} />
          <Route path="/programmes" element={<Programmes />} />
          <Route
            path="/actualites/:id?"
            element={<Catalogue key="actualites" rubrique="actualites" />}
          />
          <Route
            path="/ressources/:id?"
            element={<Catalogue key="ressources" rubrique="ressources" />}
          />
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </main>
      <PiedPage />
      {aide && (
        <Fenetre titre={t('Besoin d’aide ?', 'Need help?')} fermer={fermer}>
          <Coordonnees />
        </Fenetre>
      )}
    </>
  );
}
export function Application() {
  const [aide, afficher] = useState(false);
  return (
    <Fournisseur montrerAide={() => afficher(true)}>
      <Site aide={aide} fermer={() => afficher(false)} />
    </Fournisseur>
  );
}
