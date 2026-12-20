import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import { Component, useEffect, useState, type ReactNode } from 'react';
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom';
import { InterfacesPubliques } from './pages/InterfacesPubliques';
import { appliquerNavigationLocale } from './contenus/navigationLocale';
import { appliquerMenusSite, appliquerMarqueSite } from './contenus/navigationSite';
import { Capture } from './migration/Capture';
import { appliquerTextes } from './contenus/appliquerTextes';
import { appliquerLogo } from './contenus/appliquerLogo';
import { appliquerCouleurs } from './contenus/couleursInterface';
import { appliquerImages } from './contenus/appliquerImages';
import './styles/tailwind-migration.css';
import './styles/logo-sos.css';
import './styles/cadrage-hero.css';
import './styles/cadres-images.css';

class GardeErreur extends Component<{ children: ReactNode }, { erreur: boolean }> {
  state = { erreur: false };

  static getDerivedStateFromError() {
    return { erreur: true };
  }

  componentDidCatch(cause: Error) {
    console.error('Erreur de rendu de la capture', cause);
  }

  render() {
    if (!this.state.erreur) return this.props.children;
    return createPortal(
      <div
        className="tw:min-h-screen tw:flex tw:items-center tw:justify-center tw:p-6"
        role="alert"
      >
        Affichage impossible. Consulte la console du navigateur pour le détail de l’erreur.
      </div>,
      document.body,
    );
  }
}

function NavigationSite() {
  const naviguer = useNavigate();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    function intercepter(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const lien = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!lien || lien.target || lien.hasAttribute('download')) return;
      const adresse = lien.getAttribute('href');
      if (adresse === '#' && lien.hasAttribute('aria-controls')) {
        event.preventDefault();
        const mobile = Boolean(lien.closest('#slideout-nav'));
        lien.setAttribute('aria-expanded', mobile && !lien.parentElement?.classList.contains('toggled') ? 'false' : 'true');
        return;
      }
      if (!adresse || adresse.startsWith('#')) return;
      const url = new URL(adresse, window.location.href);
      if (url.origin !== window.location.origin) return;
      event.preventDefault();
      if (document.querySelector('#slideout-trigger.open')) {
        document.querySelector<HTMLElement>('#nav-close')?.click();
      }
      if (url.pathname === window.location.pathname && url.search === window.location.search && !url.hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      naviguer(url.pathname + url.search + url.hash);
    }
    function clavier(event: KeyboardEvent) {
      const lien = event.target instanceof HTMLAnchorElement ? event.target : null;
      if (event.key === ' ' && lien?.hasAttribute('aria-controls')) {
        event.preventDefault();
        lien.click();
      }
    }
    function focus(event: FocusEvent) {
      const cible = event.target instanceof Element ? event.target : null;
      const groupe = cible?.closest('#linkbar .menu-item-has-children');
      groupe?.querySelector(':scope > a')?.setAttribute('aria-expanded', event.type === 'focusin' ? 'true' : 'false');
    }
    document.addEventListener('click', intercepter);
    document.addEventListener('keydown', clavier);
    document.addEventListener('focusin', focus);
    document.addEventListener('focusout', focus);
    return () => {
      document.removeEventListener('click', intercepter);
      document.removeEventListener('keydown', clavier);
      document.removeEventListener('focusin', focus);
      document.removeEventListener('focusout', focus);
    };
  }, [naviguer]);

  useEffect(() => {
    const accueil = pathname === '/';
    document.body.classList.toggle('sos-page-interieure', !accueil);
    const titres: Record<string, string> = {
      '/association': 'Qui sommes-nous', '/programmes': 'Nos programmes',
      '/actualites': 'Actualités', '/ressources': 'S’informer', '/don': 'Faire un don',
      '/contact': 'Contact', '/mentions-legales': 'Mentions légales',
      '/confidentialite': 'Politique de confidentialité',
    };
    document.title = accueil ? 'SOS SMB — Santé mentale et bien-être pour tous' : (titres[pathname] || 'SOS SMB') + ' — SOS SMB';
    const cadre = requestAnimationFrame(() => {
      if (hash) {
        const cible = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (cible) { cible.scrollIntoView(); return; }
      }
      window.scrollTo(0, 0);
      if (accueil) window.dispatchEvent(new Event('resize'));
    });
    return () => cancelAnimationFrame(cadre);
  }, [pathname, hash]);

  return null;
}

function Application() {
  const { pathname } = useLocation();
  const [documentCapture, definirDocument] = useState<Document | null>(null);
  const [erreur, definirErreur] = useState(false);

  useEffect(() => {
    const controleur = new AbortController();
    fetch(import.meta.env.BASE_URL + 'capture-originale.html', { signal: controleur.signal })
      .then((reponse) => {
        if (!reponse.ok) throw new Error('Capture indisponible');
        return reponse.text();
      })
      .then((html) => {
        const document = new DOMParser().parseFromString(html, 'text/html');
        if (!document.querySelector('main .entry-content')) throw new Error('Capture invalide');
        appliquerTextes(document);
        appliquerMenusSite(document);
        appliquerLogo(document);
        appliquerCouleurs(document);
        appliquerImages(document);
        appliquerNavigationLocale(document);
        appliquerMarqueSite(document);
        definirDocument(document);
      })
      .catch((cause: Error) => {
        if (cause.name !== 'AbortError') definirErreur(true);
      });
    return () => controleur.abort();
  }, []);

  if (!documentCapture) {
    return createPortal(
      <div
        className="tw:min-h-screen tw:flex tw:items-center tw:justify-center tw:p-6"
        role="status"
      >
        {erreur ? 'Impossible de charger la capture HTML.' : 'Chargement…'}
      </div>,
      document.body,
    );
  }
  return createPortal(
    <>
      <NavigationSite />
      <Capture documentCapture={documentCapture} accueil={pathname === '/'} contenuPage={<InterfacesPubliques />} />
    </>,
    document.body,
  );
}

// Le portail conserve les enfants directs de body attendus par les styles de référence.
createRoot(document.createElement('div')).render(
  <BrowserRouter>
    <GardeErreur>
      <Application />
    </GardeErreur>
  </BrowserRouter>,
);
