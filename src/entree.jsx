import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';
import { Capture } from './migration/Capture';
import './styles/tailwind-migration.css';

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
createRoot(document.createElement('div')).render(<Application />);
