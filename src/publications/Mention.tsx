import { useState } from 'react';
import { Heart } from 'lucide-react';
import { utiliserSite } from '../commun/Contexte';
import { modifierMention, demonstration } from '../services/api';
import type { Article } from '../services/modeles';

// Mémoire de l’onglet uniquement. Aucun historique de lecture n’est enregistré sur disque.
const favoris = new Set<string>();
export function Mention({ article }: { article: Article }) {
  const { t } = utiliserSite();
  const [actif, cocher] = useState(favoris.has(article.id));
  const [attente, patienter] = useState(false);
  const [erreur, signaler] = useState(false);
  async function basculer() {
    if (attente) return;
    patienter(true);
    signaler(false);
    try {
      if (!demonstration) await modifierMention(article.id, !actif);
      if (actif) favoris.delete(article.id);
      else favoris.add(article.id);
      cocher(!actif);
    } catch {
      signaler(true);
    } finally {
      patienter(false);
    }
  }
  return (
    <div>
      <button
        className="choix flex gap-2 items-center"
        aria-pressed={actif}
        onClick={basculer}
        disabled={attente}
      >
        <Heart size={18} fill={actif ? 'currentColor' : 'none'} />
        {t('J’aime', 'Like')} · {(article.mentions ?? 0) + Number(actif)}
      </button>
      {erreur && (
        <p role="alert">
          {t('Modification impossible. Réessayez.', 'Unable to update. Please retry.')}
        </p>
      )}
      {demonstration && actif && (
        <span className="text-sm">
          {t('Visible dans cet onglet uniquement.', 'Visible only in this tab.')}
        </span>
      )}
    </div>
  );
}
