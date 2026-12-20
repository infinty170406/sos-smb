import { utiliserSite } from '../commun/Contexte';
import { LienFleche, Page } from '../commun/Elements';
import { courriels, contactTechnique } from '../contenus/association';
import { demonstration } from '../services/api';

export function Mentions() {
  const { t } = utiliserSite();
  return (
    <Page
      titre={t('Mentions légales', 'Legal notice')}
      intro="S.O.S Santé Mentale et Bien-Être pour Tous (SOS SMB)"
    >
      <div className="espace max-w-3xl">
        <h2>{t('Éditeur du site', 'Publisher')}</h2>
        <p>
          {t(
            'Association enregistrée sous le numéro 000926/RDA/JO6/SAAJP/BAPP. Siège à Tam-Tam, Biyem-Assi, Yaoundé, Cameroun.',
            'Association registration number 000926/RDA/JO6/SAAJP/BAPP. Based in Tam-Tam, Biyem-Assi, Yaoundé, Cameroon.',
          )}
        </p>
        <p>{t('Président de l’association', 'Association president')} — F. Kloran Sardou Ukpong</p>
        {contactTechnique && (
          <p>
            {t('Contact technique', 'Technical contact')} —{' '}
            <a className="lien" href={'mailto:' + contactTechnique}>
              {contactTechnique}
            </a>
          </p>
        )}
        <h3>{t('Crédits', 'Credits')}</h3>
        <p>
          {t(
            'Logo fourni par SOS SMB. Les visuels de démonstration générés par intelligence artificielle illustrent les activités sans représenter les membres ou bénéficiaires réels.',
            'Logo provided by SOS SMB. AI-generated demonstration images illustrate activities and do not depict actual members or participants.',
          )}
        </p>
        <LienFleche vers="/confidentialite">
          {t('Politique de confidentialité', 'Privacy policy')}
        </LienFleche>
      </div>
    </Page>
  );
}
export function Confidentialite() {
  const { t } = utiliserSite();
  return (
    <Page
      titre={t('Politique de confidentialité', 'Privacy policy')}
      intro={t(
        'Comment le site utilise les informations que vous choisissez de partager.',
        'How this website uses information you choose to share.',
      )}
    >
      <div className="espace max-w-3xl">
        {demonstration && (
          <p className="avis">
            {t(
              'Mode démonstration. Les formulaires ne transmettent aucune donnée.',
              'Demo mode. Forms do not send data.',
            )}
          </p>
        )}
        <h2>{t('Messages et témoignages', 'Messages and stories')}</h2>
        <p>
          {t(
            'Une fois l’envoi activé, SOS SMB utilise votre nom, votre adresse e-mail, votre téléphone facultatif et le contenu du message pour traiter votre demande. Évitez d’y inclure des dossiers médicaux ou des informations sur des tiers.',
            'When submission is enabled, SOS SMB uses your name, email, optional phone number and message to respond to your request. Avoid including medical records or other people’s information.',
          )}
        </p>
        <p>
          {t(
            'Les témoignages sont destinés à une publication après accord de leur auteur et validation par l’équipe. Utilisez un pseudonyme si vous le souhaitez.',
            'Stories are intended for publication with your consent after review. You may use a pseudonym.',
          )}
        </p>
        <h3>{t('Sur votre appareil', 'On your device')}</h3>
        <p>
          {t(
            'Le site mémorise la langue dans votre navigateur. Le contenu des formulaires n’est pas enregistré dans le stockage local. Les liens WhatsApp et réseaux sociaux ouvrent des services externes qui appliquent leurs propres règles.',
            'This website remembers your language in the browser. Form contents are not saved in local storage. WhatsApp and social links open external services with their own policies.',
          )}
        </p>
        <h3>{t('Vos demandes', 'Your requests')}</h3>
        <p>
          {t(
            'Pour toute question, correction ou demande de suppression, écrivez à',
            'For questions, corrections or removal requests, contact',
          )}{' '}
          <a className="lien" href={'mailto:' + courriels[0]}>
            {courriels[0]}
          </a>
          .
        </p>
      </div>
    </Page>
  );
}
