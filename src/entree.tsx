import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom';
import { AccueilSite } from './site/AccueilSite';
import { EnteteSite } from './site/EnteteSite';
import { PiedSite } from './site/PiedSite';
import { metadonnees } from './contenus/metadonnees';

const InterfacesPubliques = lazy(() =>
  import('./pages/InterfacesPubliques').then((module) => ({ default: module.InterfacesPubliques })),
);
import './styles/apparence-site.css';
import './styles/tailwind.css';
import './styles/logo-sos.css';
import './styles/cadrage-hero.css';
import './styles/cadres-images.css';
import './styles/interactions.css';

class GardeErreur extends Component<{ children: ReactNode }, { erreur: boolean }> {
  state = { erreur: false };
  static getDerivedStateFromError() {
    return { erreur: true };
  }
  componentDidCatch(cause: Error) {
    console.error('Erreur de rendu', cause);
  }
  render() {
    return this.state.erreur
      ? createPortal(
          <div role="alert" className="tw:p-6">
            Affichage impossible. Veuillez réessayer.
          </div>,
          document.body,
        )
      : this.props.children;
  }
}

function Application() {
  const { pathname, hash } = useLocation();
  const naviguer = useNavigate();
  const [ouvert, definirOuvert] = useState(false);
  const [sousMenu, definirSousMenu] = useState<string | null>(null);

  useEffect(() => {
    function intercepter(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const lien =
        event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!lien || lien.target || lien.hasAttribute('download')) return;
      const adresse = lien.getAttribute('href');
      if (!adresse || adresse === '#' || adresse.startsWith('#')) return;
      const url = new URL(adresse, window.location.href);
      if (url.origin !== window.location.origin) return;
      event.preventDefault();
      definirOuvert(false);
      definirSousMenu(null);
      if (url.pathname === window.location.pathname && !url.hash)
        window.scrollTo({ top: 0, behavior: 'smooth' });
      naviguer(url.pathname + url.search + url.hash);
    }
    document.addEventListener('click', intercepter);
    return () => document.removeEventListener('click', intercepter);
  }, [naviguer]);

  useEffect(() => {
    document.body.classList.toggle('sos-page-interieure', pathname !== '/');
    document.body.classList.toggle('home', pathname === '/');
    const titres: Record<string, string> = {
      '/association': 'Qui sommes-nous',
      '/programmes': 'Nos programmes',
      '/actualites': 'Actualités',
      '/ressources': 'S’informer',
      '/don': 'Faire un don',
      '/contact': 'Contact',
      '/mentions-legales': 'Mentions légales',
      '/confidentialite': 'Politique de confidentialité',
    };
    document.title =
      pathname === '/' ? metadonnees.titre : (titres[pathname] || 'SOS SMB') + ' — SOS SMB';
    const cadre = requestAnimationFrame(() => {
      const cible = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      if (cible) cible.scrollIntoView();
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(cadre);
  }, [pathname, hash]);

  return createPortal(
    <>
      <EnteteSite
        ouvert={ouvert}
        basculer={definirOuvert}
        sousMenu={sousMenu}
        definirSousMenu={definirSousMenu}
      />
      {pathname === '/' ? (
        <AccueilSite />
      ) : (
        <Suspense
          fallback={
            <main className="tw:p-6" role="status">
              Chargement…
            </main>
          }
        >
          <InterfacesPubliques />
        </Suspense>
      )}
      <PiedSite />
    </>,
    document.body,
  );
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <GardeErreur>
      <Application />
    </GardeErreur>
  </BrowserRouter>,
);
