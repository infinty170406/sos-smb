import { type FormEvent } from 'react';
import { demonstration } from '../services/api';
import { useEnvoi } from './useEnvoi';

import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { appel } from '../contenus/association';
import type { CoordonneesPubliques } from '../services/modeles';
import { envoyerMessage } from '../services/api';
const motifs = [
  ['aide', 'Demande d’aide'],
  ['information', 'Information'],
  ['benevolat', 'Bénévolat'],
  ['don', 'Don'],
  ['partenariat', 'Partenariat'],
  ['formation', 'Formation'],
  ['autre', 'Autre'],
];
export function Contact({ coordonnees }: { coordonnees: CoordonneesPubliques }) {
  const { telephones, courriels, whatsapp } = coordonnees;
  const [params] = useSearchParams();
  const motif = params.get('motif') || '';
  const [urgent, signaler] = useState(false);
  const { etat, brouillon, actif, effacer, transmettre } = useEnvoi(courriels[0]);
  async function envoyer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formulaire = event.currentTarget;
    const form = new FormData(formulaire);
    const lire = (cle: string) => String(form.get(cle) || '').trim();
    const message = {
      nom: lire('nom'),
      courriel: lire('courriel'),
      telephone: lire('telephone'),
      sujet: lire('sujet'),
      message: lire('message'),
      urgent,
      consentement: form.has('consentement'),
    };

    if (!message.nom || !message.message || !message.consentement)
      return effacer('Vérifiez votre nom, votre message et votre consentement.');
    const corps = [
      message.message,
      '',
      'Nom : ' + message.nom,
      'E-mail : ' + message.courriel,
      'Téléphone : ' + message.telephone,
      'Demande urgente : ' + (urgent ? 'Oui' : 'Non'),
    ].join('\n');
    const succes = await transmettre(
      message.sujet,
      corps,
      () => envoyerMessage(message),
      'Votre message a été envoyé.',
    );
    if (succes) {
      formulaire.reset();
      signaler(false);
    }
  }
  return (
    <>
      <p>
        Pour une urgence immédiate, appelez le <a href={appel(telephones[0])}>{telephones[0]}</a>
        {telephones[1] && (
          <>
            {' '}
            ou le <a href={appel(telephones[1])}>{telephones[1]}</a>
          </>
        )}
        .
      </p>
      <p>
        <a href={whatsapp} target="_blank" rel="noreferrer">
          WhatsApp
        </a>{' '}
        · <a href={'mailto:' + courriels[0]}>{courriels[0]}</a>
      </p>
      <form onChange={() => effacer()} onSubmit={envoyer}>
        <fieldset disabled={actif} className="sos-formulaire">
          <legend className="tw:sr-only">Contact</legend>
          <label>
            Nom
            <input name="nom" required maxLength={90} autoComplete="name" />
          </label>
          <label>
            E-mail
            <input name="courriel" type="email" required maxLength={254} autoComplete="email" />
          </label>
          <label>
            Téléphone facultatif
            <input name="telephone" type="tel" maxLength={25} autoComplete="tel" />
          </label>
          <label>
            Sujet
            <select
              name="sujet"
              required
              defaultValue={motifs.some(([v]) => v === motif) ? motif : ''}
            >
              <option value="">Choisir un sujet</option>
              {motifs.map(([v, t]) => (
                <option key={v} value={v}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label>
            Message
            <textarea name="message" required maxLength={3000} rows={5} />
          </label>
          <label className="sos-case">
            <input type="checkbox" checked={urgent} onChange={(e) => signaler(e.target.checked)} />{' '}
            Demande urgente
          </label>
          {urgent && (
            <p role="alert">
              Pour une aide urgente, appelez le <a href={appel(telephones[0])}>{telephones[0]}</a>.
            </p>
          )}
          <label className="sos-case">
            <input name="consentement" type="checkbox" required /> J’accepte l’utilisation de mes
            données selon la <Link to="/confidentialite">politique de confidentialité</Link>.
          </label>
          <button className="button button-green" type="submit">
            {demonstration ? 'Préparer le message' : 'Envoyer le message'}
          </button>
        </fieldset>
        <p role="status">{etat}</p>
        {brouillon && <a href={brouillon}>Ouvrir mon application e-mail</a>}
      </form>
    </>
  );
}
