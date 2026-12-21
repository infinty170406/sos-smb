import { type FormEvent } from 'react';
import { demonstration } from '../services/api';
import { useEnvoi } from './useEnvoi';

import type { Temoignage } from '../services/modeles';
import { proposerTemoignage } from '../services/api';
export function Temoignages({ temoignages }: { temoignages: Temoignage[] }) {
  const { etat, brouillon, actif, effacer, transmettre } = useEnvoi();
  async function envoyer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formulaire = event.currentTarget;
    const valeurs = new FormData(formulaire);
    const temoignage = {
      auteur: String(valeurs.get('auteur') || '').trim(),
      texte: String(valeurs.get('texte') || '').trim(),
      consentement: valeurs.has('consentement'),
    };

    if (!temoignage.auteur || !temoignage.texte || !temoignage.consentement)
      return effacer('Vérifiez votre pseudonyme, votre témoignage et votre consentement.');
    if (
      await transmettre(
        'Proposition de témoignage',
        temoignage.auteur + '\n\n' + temoignage.texte,
        () => proposerTemoignage(temoignage),
        'Votre témoignage a été transmis pour validation.',
      )
    )
      formulaire.reset();
  }
  return (
    <>
      {temoignages.map((t, i) => (
        <blockquote key={i}>
          <p>{t.texte}</p>
          <cite>{t.auteur}</cite>
        </blockquote>
      ))}
      <details>
        <summary>Proposer un témoignage</summary>
        <p>
          Les témoignages sont examinés par l’équipe avant publication. Vous pouvez utiliser un
          pseudonyme.
        </p>
        <form onChange={() => effacer()} onSubmit={envoyer}>
          <fieldset disabled={actif} className="sos-formulaire">
            <legend className="tw:sr-only">Témoignage</legend>
            <label>
              Nom ou pseudonyme
              <input name="auteur" required maxLength={70} />
            </label>
            <label>
              Votre témoignage
              <textarea name="texte" required rows={5} maxLength={2000} />
            </label>
            <label className="sos-case">
              <input type="checkbox" name="consentement" required /> J’accepte que ce texte soit
              examiné en vue d’une publication.
            </label>
            <button className="button button-green" type="submit">
              {demonstration ? 'Préparer le témoignage' : 'Transmettre le témoignage'}
            </button>
          </fieldset>
          <p role="status">{etat}</p>
          {brouillon && <a href={brouillon}>Ouvrir mon application e-mail</a>}
        </form>
      </details>
    </>
  );
}
