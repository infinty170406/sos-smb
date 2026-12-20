import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import { Component, useEffect, useState } from 'react';
import { Capture } from './migration/Capture';
import { appliquerTextes } from './contenus/appliquerTextes';
import { appliquerLogo } from './contenus/appliquerLogo';
import { appliquerCouleurs } from './contenus/couleursInterface';
import { appliquerImages } from './contenus/appliquerImages';
import './styles/tailwind-migration.css';
import './styles/logo-sos.css';
import './styles/cadrage-hero.css';

class GardeErreur extends Component {
  state = { erreur: false };

  static getDerivedStateFromError() {
    return { erreur: true };
  }

  componentDidCatch(cause) {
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

function Application() {
  const [documentCapture, definirDocument] = useState(null);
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
        appliquerLogo(document);
        appliquerCouleurs(document);
        appliquerImages(document);
        definirDocument(document);
      })
      .catch((cause) => {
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
  return createPortal(<Capture documentCapture={documentCapture} />, document.body);
}

// Le portail conserve les enfants directs de body attendus par les styles de référence.
createRoot(document.createElement('div')).render(
  <GardeErreur>
    <Application />
  </GardeErreur>,
);
