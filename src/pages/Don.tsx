import { useState } from 'react';
import { Copy, Check, MessageCircle } from 'lucide-react';
import { utiliserSite } from '../commun/Contexte';
import { Page, LienFleche } from '../commun/Elements';
import { operateurs, whatsapp, courriels, type Operateur } from '../contenus/association';

function MoyenDon({ operateur }: { operateur: Operateur }) {
  const { t } = utiliserSite();
  const [etat, modifier] = useState<'pret' | 'copie' | 'erreur'>('pret');
  async function copier() {
    try {
      await navigator.clipboard.writeText(operateur.numero);
      modifier('copie');
    } catch {
      modifier('erreur');
    }
  }
  return (
    <div className="avis">
      <h3>{operateur.nom}</h3>
      <p>{operateur.beneficiaire}</p>
      <button className="lien select-text" onClick={copier}>
        {etat === 'copie' ? <Check size={18} /> : <Copy size={18} />}
        {operateur.numero} · {etat === 'copie' ? t('Copié', 'Copied') : t('Copier', 'Copy')}
      </button>
      {etat === 'erreur' && (
        <p role="status">
          {t(
            'Sélectionnez le numéro et copiez-le manuellement.',
            'Select and copy the number manually.',
          )}
        </p>
      )}
    </div>
  );
}
export function Don() {
  const { t, contenus } = utiliserSite();
  const [montant, choisir] = useState(5000);
  const message = t(
    'Bonjour SOS SMB, je souhaite faire un don de ' +
      montant +
      ' FCFA. Pouvez-vous me confirmer les coordonnées Mobile Money ?',
    'Hello SOS SMB, I would like to donate ' +
      montant +
      ' FCFA. Could you confirm the Mobile Money details?',
  );
  return (
    <Page
      titre={t('Faire un don', 'Make a donation')}
      intro={
        contenus.textes.don ||
        t(
          'Votre soutien contribue à la création de livrets de sensibilisation, à la formation et à l’accompagnement des communautés.',
          'Your support helps fund educational booklets, training and community support.',
        )
      }
    >
      <div className="colonnes">
        <section className="espace">
          <h2>{t('Votre contribution', 'Your contribution')}</h2>
          <fieldset>
            <legend>{t('Montants suggérés en FCFA', 'Suggested amounts in FCFA')}</legend>
            <div className="flex flex-wrap gap-3 mt-4">
              {[1000, 2500, 5000, 10000, 25000].map((somme) => (
                <button
                  type="button"
                  key={somme}
                  aria-pressed={montant === somme}
                  className="choix"
                  onClick={() => choisir(somme)}
                >
                  {somme.toLocaleString('fr-FR')}
                </button>
              ))}
            </div>
          </fieldset>
          <p>
            {t(
              'Vous restez libre de choisir un autre montant lors du transfert. Ce site ne prélève aucun paiement.',
              'You can choose a different amount when making the transfer. No payment is taken on this site.',
            )}
          </p>
          {operateurs.map((op) => (
            <MoyenDon key={op.nom} operateur={op} />
          ))}
          {operateurs.length === 0 && (
            <p className="avis">
              {t(
                'Les numéros MTN Mobile Money et Orange Money ne sont pas encore publiés. Demandez les coordonnées de don à SOS SMB avant tout transfert.',
                'MTN Mobile Money and Orange Money numbers have not been published yet. Ask SOS SMB for the donation details before making any transfer.',
              )}
            </p>
          )}
          <a
            className="bouton"
            target="_blank"
            rel="noreferrer"
            href={whatsapp + '?text=' + encodeURIComponent(message)}
          >
            <MessageCircle size={20} />
            {t('Demander les coordonnées', 'Request donation details')}
          </a>
        </section>
        <section className="espace">
          <h2>{t('Comment donner ?', 'How to donate')}</h2>
          <ol className="etapes">
            <li>
              {t(
                'Obtenez le numéro de don et le nom du bénéficiaire auprès de l’association.',
                'Get the donation number and beneficiary name from the association.',
              )}
            </li>
            <li>
              {t(
                'Dans MTN Mobile Money ou Orange Money, saisissez le numéro et le montant. Vérifiez le nom du titulaire avant de confirmer.',
                'Enter the number and amount in MTN Mobile Money or Orange Money. Verify the beneficiary name before confirming.',
              )}
            </li>
            <li>
              {t(
                'Gardez le reçu. Pour demander une confirmation, envoyez la référence du transfert en masquant vos données privées.',
                'Keep the receipt. For confirmation, share the transaction reference with private information hidden.',
              )}{' '}
              <a className="lien" href={whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>{' '}
              ·{' '}
              <a className="lien" href={'mailto:' + courriels[0]}>
                E-mail
              </a>
            </li>
          </ol>
          <h3>{t('Transparence', 'Transparency')}</h3>
          <p>
            {t(
              'Vous pouvez demander des précisions sur l’utilisation de votre contribution. Ne communiquez jamais votre code secret.',
              'You can ask how your contribution is used. Never share your PIN.',
            )}
          </p>
          <LienFleche vers="/contact?motif=don">
            {t('Contacter l’association', 'Contact the association')}
          </LienFleche>
        </section>
      </div>
    </Page>
  );
}
