import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { pages, type Chemin } from '../contenus/metadonnees';
import { nomComplet } from '../contenus/identite';
import type { Article } from '../services/modeles';

function metadata(nom: string, valeur: string) {
  const attribut = nom.startsWith('og:') ? 'property' : 'name';
  const meta =
    document.head.querySelector('meta[' + attribut + '="' + nom + '"]') ||
    document.createElement('meta');
  meta.setAttribute(attribut, nom);
  meta.setAttribute('content', valeur);
  if (!meta.isConnected) document.head.append(meta);
}

export function DocumentSite({
  children,
  publication,
  introuvable = false,
}: {
  children: ReactNode;
  publication?: Article;
  introuvable?: boolean;
}) {
  const { pathname, hash, search, key } = useLocation();
  const precedent = useRef<{ pathname: string; search: string; hash: string } | null>(null);
  const accueil = pathname === '/';
  useEffect(() => {
    document.body.classList.toggle('home', accueil);
    document.body.classList.toggle('sos-page-interieure', !accueil);
    const chemin = pathname.replace(/\/$/, '') || '/';
    const [nom, description] = publication
      ? [publication.titre, publication.resume]
      : pages[chemin as Chemin] || ['Page introuvable', 'Cette page est indisponible.'];
    document.title = accueil ? nomComplet : nom + ' — ' + nomComplet;
    metadata('description', description);
    metadata('og:title', document.title);
    metadata('og:description', description);
    metadata('og:type', publication ? 'article' : 'website');
    const site = import.meta.env.VITE_URL_SITE;
    const indexer = site && !introuvable && site === window.location.origin;
    metadata('robots', indexer ? 'index, follow' : 'noindex, nofollow');
    if (!site || introuvable) return;
    const lien = document.createElement('link');
    lien.rel = 'canonical';
    lien.href = site + chemin;
    document.head.append(lien);
    metadata('og:url', lien.href);
    metadata('og:image', site + '/images/logo.jpeg');
    return () => {
      lien.remove();
      document.head.querySelector('meta[property="og:url"]')?.remove();
    };
  }, [pathname, accueil, publication, introuvable]);
  useEffect(() => {
    const avant = precedent.current;
    precedent.current = { pathname, search, hash };
    if (
      avant?.pathname === pathname &&
      avant.hash === hash &&
      avant.search !== search &&
      ['/ressources', '/actualites'].includes(pathname)
    )
      return;
    const cible = document.getElementById(hash.slice(1)) || document.getElementById('main');
    if (!cible) return;
    cible.tabIndex = -1;
    cible.focus({ preventScroll: true });
    if (hash && cible.id !== 'main') cible.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, search, key]);
  return (
    <main id="main" className={accueil ? 'tw:block' : 'sos-pages tw:block'} tabIndex={-1}>
      <div id="content-wrapper">
        <div className="content">
          <div className="entry entry-single">
            <div className="entry-content">{children}</div>
          </div>
        </div>
      </div>
    </main>
  );
}
