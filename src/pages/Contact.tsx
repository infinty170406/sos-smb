import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { utiliserSite } from '../commun/Contexte';
import { Page, Coordonnees, BoutonAide } from '../commun/Elements';
import { Formulaire } from '../commun/Formulaire';
import { contactTechnique, reseaux } from '../contenus/association';
import { envoyerMessage } from '../services/api';

export function Contact() {
  const { t, contenus } = utiliserSite();
  const [parametres] = useSearchParams();
  const [urgent, signaler] = useState(false);
  const motifs = [
    ['aide', t('Aide', 'Support')],
    ['information', 'Information'],
    ['benevolat', t('Bénévolat', 'Volunteering')],
    ['don', t('Don', 'Donation')],
    ['partenariat', t('Partenariat', 'Partnership')],
    ['formation', t('Formation', 'Training')],
    ['autre', t('Autre', 'Other')],
  ];
  const motif = parametres.get('motif') || '';
  return (
    <Page
      titre={t('Nous contacter', 'Contact us')}
      intro={
        contenus.textes.contact ||
        t(
          'Pour une réponse immédiate, privilégiez la ligne d’écoute. Le formulaire est destiné aux demandes qui peuvent attendre.',
          'For immediate support, please call our listening line. Use the form for requests that can wait.',
        )
      }
    >
      <div className="colonnes">
        <aside className="espace">
          <Coordonnees />
          <div>
            <h3>{t('Siège social', 'Head office')}</h3>
            <p>
              {t(
                'Tam-Tam, Biyem-Assi, Yaoundé, Cameroun',
                'Tam-Tam, Biyem-Assi, Yaoundé, Cameroon',
              )}
            </p>
          </div>
          {reseaux.length > 0 && (
            <div>
              <h3>{t('Réseaux sociaux', 'Social media')}</h3>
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
              <h3>{t('Contact technique', 'Technical contact')}</h3>
              <p className="text-base">
                {t('Pour signaler un problème sur le site uniquement.', 'For website issues only.')}
              </p>
              <a className="lien" href={'mailto:' + contactTechnique}>
                {contactTechnique}
              </a>
            </div>
          )}
        </aside>
        <section>
          <h2 className="mb-5">{t('Envoyer un message', 'Send a message')}</h2>
          <Formulaire
            libelle={t('Envoyer', 'Send')}
            consentement={t(
              'J’accepte que SOS SMB utilise mes coordonnées pour répondre à ma demande.',
              'I agree that SOS SMB may use my details to reply.',
            )}
            succes={t(
              'Merci. Votre demande a été transmise à SOS SMB.',
              'Thank you. Your request has been sent to SOS SMB.',
            )}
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
                {t('Nom', 'Name')}
                <input name="nom" required maxLength={90} autoComplete="name" />
              </label>
              <label>
                {t('Adresse e-mail', 'Email address')}
                <input name="courriel" type="email" required maxLength={254} autoComplete="email" />
              </label>
              <label>
                {t('Téléphone (facultatif)', 'Phone (optional)')}
                <input name="telephone" type="tel" autoComplete="tel" maxLength={25} />
              </label>
              <label>
                {t('Sujet', 'Subject')}
                <select
                  key={motif}
                  name="sujet"
                  required
                  defaultValue={motifs.some(([valeur]) => valeur === motif) ? motif : ''}
                >
                  <option value="">{t('Choisir un sujet', 'Choose a subject')}</option>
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
                placeholder={t(
                  'Évitez les informations médicales ou confidentielles.',
                  'Avoid sharing medical or confidential information.',
                )}
              />
            </label>
            <label className="case">
              <input
                name="urgent"
                type="checkbox"
                checked={urgent}
                onChange={(e) => signaler(e.target.checked)}
              />
              {t('Demande urgente', 'Urgent request')}
            </label>
            {urgent && (
              <div className="avis space-y-3" role="alert">
                <p>
                  {t(
                    'Ce formulaire ne garantit pas une réponse immédiate. Vous pouvez appeler dès maintenant.',
                    'This form does not guarantee an immediate response. You can call now.',
                  )}
                </p>
                <BoutonAide />
              </div>
            )}
          </Formulaire>
        </section>
      </div>
    </Page>
  );
}
