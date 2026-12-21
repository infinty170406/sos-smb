import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Article } from '../services/modeles';
import { demonstration, modifierMention } from '../services/api';
export function PublicationActions({
  publication,
  type,
}: {
  publication: Article;
  type: 'actualites' | 'ressources';
}) {
  const cle = 'sos-mention-' + publication.id;
  const [aime, definirAime] = useState(() => {
    try {
      return localStorage.getItem(cle) === '1';
    } catch {
      return false;
    }
  });
  const [erreur, definirErreur] = useState('');
  const [enCours, definirEnCours] = useState(false);
  async function changerMention() {
    if (enCours) return;
    definirEnCours(true);
    try {
      if (!demonstration) await modifierMention(publication.id, !aime);
      try {
        localStorage.setItem(cle, aime ? '0' : '1');
      } catch {
        /* stockage indisponible */
      }
      definirAime(!aime);
      definirErreur('');
    } catch {
      definirErreur('La mention n’a pas pu être enregistrée.');
    } finally {
      definirEnCours(false);
    }
  }
  return (
    <div className="container container-small tw:flex tw:flex-wrap tw:gap-4">
      {type === 'actualites' && (
        <button
          className="sos-bouton"
          type="button"
          aria-pressed={aime}
          disabled={enCours}
          onClick={changerMention}
        >
          {aime ? 'Je n’aime plus' : 'J’aime'}
        </button>
      )}
      {erreur && <p role="alert">{erreur}</p>}
      <Link className="button button-green" to={'/' + type}>
        Retour à la liste
      </Link>
    </div>
  );
}
