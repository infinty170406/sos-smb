import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { demonstration } from '../services/api';
import { utiliserSite } from './Contexte';

type Etat = 'saisie' | 'envoi' | 'succes' | 'erreur' | 'simulation' | 'invalide';

export function Formulaire({
  children,
  envoyer,
  consentement,
  succes,
  libelle,
}: {
  children: ReactNode;
  envoyer: (donnees: FormData) => Promise<void>;
  consentement: string;
  succes: string;
  libelle: string;
}) {
  const { t } = utiliserSite();
  const [etat, modifier] = useState<Etat>('saisie');
  const attente = etat === 'envoi';
  async function soumettre(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (attente) return;
    const formulaire = e.currentTarget;
    const donnees = new FormData(formulaire);
    if (
      donnees.get('adresseSite') ||
      [...formulaire.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]')].some(
        (champ) => !champ.value.trim(),
      )
    ) {
      modifier('invalide');
      return;
    }
    if (demonstration) {
      modifier('simulation');
      return;
    }
    modifier('envoi');
    try {
      await envoyer(donnees);
      formulaire.reset();
      modifier('succes');
    } catch {
      modifier('erreur');
    }
  }
  return (
    <form
      className="formulaire"
      onSubmit={soumettre}
      aria-busy={attente}
      onChange={() => {
        if (!attente) modifier('saisie');
      }}
    >
      {demonstration && <p className="avis">{t('modeDemo')}</p>}
      <fieldset disabled={attente} className="space-y-5 min-w-0">
        <input hidden tabIndex={-1} name="adresseSite" autoComplete="off" aria-hidden />
        {children}
        <label className="case">
          <input type="checkbox" name="consentement" required />
          <span>
            {consentement}{' '}
            <Link to="/confidentialite" target="_blank" className="underline text-espoir">
              {t('confidentialite')}
            </Link>
          </span>
        </label>
        <button type="submit" className="bouton">
          <Send size={17} />
          {attente ? t('envoi') : demonstration ? t('tester') : libelle}
        </button>
      </fieldset>
      <div role="status" aria-live="polite">
        {etat === 'succes' && succes}
        {etat === 'simulation' && t('simulation')}
        {etat === 'erreur' && t('erreurEnvoi')}
        {etat === 'invalide' && t('champsObligatoires')}
      </div>
    </form>
  );
}
