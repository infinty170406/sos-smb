import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { utiliserSite } from '../commun/Contexte';
import { Page, Coordonnees, BoutonAide } from '../commun/Elements';
import { Formulaire } from '../commun/Formulaire';
import { contactTechnique, reseaux } from '../contenus/association';
import { envoyerMessage } from '../services/api';

export function Contact() {
  const { t, contenus, coordonnees } = utiliserSite();
  const [parametres] = useSearchParams();
  const [urgent, signaler] = useState(false);
  const motifs = [
    ['aide', t('aide')],
    ['information', 'Information'],
    ['benevolat', t('benevolat')],
    ['don', t('don')],
    ['partenariat', t('partenariat')],
    ['formation', t('formation')],
    ['autre', t('autre')],
  ];
  const motif = parametres.get('motif') || '';
  return (
    <Page titre={t('contacter')} intro={contenus.textes.contact || t('introductionContact')}>
      <div className="colonnes">
        <aside className="espace">
          <Coordonnees />
          <div>
            <h3>{t('siege')}</h3>
            <p>
              {coordonnees.adresse === 'Tam-Tam, Biyem-Assi, Yaoundé, Cameroun'
                ? t('adresse')
                : coordonnees.adresse}
            </p>
          </div>
          {reseaux.length > 0 && (
            <div>
              <h3>{t('reseaux')}</h3>
              {reseaux.map(([nom, lien]) => (
                <a
                  className="block text-espoir"
                  key={nom}
                  href={lien}
                  target="_blank"
                  rel="noreferrer"
                >
                  {nom}
                </a>
              ))}
            </div>
          )}
          {contactTechnique && (
            <div>
              <h3>{t('contactTechnique')}</h3>
              <p className="text-base">{t('indicationTechnique')}</p>
              <a className="lien" href={'mailto:' + contactTechnique}>
                {contactTechnique}
              </a>
            </div>
          )}
        </aside>
        <section>
          <h2 className="mb-5">{t('envoyerMessage')}</h2>
          <Formulaire
            libelle={t('envoyer')}
            consentement={t('consentementContact')}
            succes={t('confirmationContact')}
            envoyer={async (donnees) => {
              const lire = (cle: string) => String(donnees.get(cle) ?? '').trim();
              await envoyerMessage({
                nom: lire('nom'),
                courriel: lire('courriel'),
                telephone: lire('telephone'),
                sujet: lire('sujet'),
                message: lire('message'),
                urgent: donnees.has('urgent'),
                consentement: donnees.has('consentement'),
              });
              signaler(false);
            }}
          >
            <div className="champs">
              <label>
                {t('nom')}
                <input name="nom" required maxLength={90} autoComplete="name" />
              </label>
              <label>
                {t('courriel')}
                <input name="courriel" type="email" required maxLength={254} autoComplete="email" />
              </label>
              <label>
                {t('telephone')}
                <input name="telephone" type="tel" autoComplete="tel" maxLength={25} />
              </label>
              <label>
                {t('sujet')}
                <select
                  key={motif}
                  name="sujet"
                  required
                  defaultValue={motifs.some(([valeur]) => valeur === motif) ? motif : ''}
                >
                  <option value="">{t('choisirSujet')}</option>
                  {motifs.map(([valeur, texte]) => (
                    <option key={valeur} value={valeur}>
                      {texte}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Message
              <textarea
                name="message"
                rows={5}
                maxLength={3000}
                required
                placeholder={t('conseilMessage')}
              />
            </label>
            <label className="case">
              <input
                name="urgent"
                type="checkbox"
                checked={urgent}
                onChange={(e) => signaler(e.target.checked)}
              />
              {t('urgence')}
            </label>
            {urgent && (
              <div className="avis space-y-3" role="alert">
                <p>{t('avertissementUrgence')}</p>
                <BoutonAide />
              </div>
            )}
          </Formulaire>
        </section>
      </div>
    </Page>
  );
}
