import { utiliserSite } from '../commun/Contexte';
import { LienFleche, Page } from '../commun/Elements';
import { contactTechnique } from '../contenus/association';
import { demonstration } from '../services/api';

export function Mentions() {
  const { t } = utiliserSite();
  return (
    <Page titre={t('mentions')} intro="S.O.S Santé Mentale et Bien-Être pour Tous (SOS SMB)">
      <div className="espace max-w-3xl">
        <h2>{t('editeur')}</h2>
        <p>{t('enregistrement')}</p>
        <p>{t('president')} — F. Kloran Sardou Ukpong</p>
        {contactTechnique && (
          <p>
            {t('contactTechnique')} —{' '}
            <a className="lien" href={'mailto:' + contactTechnique}>
              {contactTechnique}
            </a>
          </p>
        )}
        <h3>{t('credits')}</h3>
        <p>{t('texteCredits')}</p>
        <LienFleche vers="/confidentialite">{t('politique')}</LienFleche>
      </div>
    </Page>
  );
}
export function Confidentialite() {
  const {
    t,
    coordonnees: { courriels },
  } = utiliserSite();
  return (
    <Page titre={t('politique')} intro={t('introductionPolitique')}>
      <div className="espace max-w-3xl">
        {demonstration && <p className="avis">{t('demoConfidentialite')}</p>}
        <h2>{t('messages')}</h2>
        <p>{t('donneesContact')}</p>
        <p>{t('donneesTemoignages')}</p>
        <h3>{t('appareil')}</h3>
        <p>{t('stockage')}</p>
        <h3>{t('demandes')}</h3>
        <p>
          {t('droits')}{' '}
          <a className="lien" href={'mailto:' + courriels[0]}>
            {courriels[0]}
          </a>
          .
        </p>
      </div>
    </Page>
  );
}
