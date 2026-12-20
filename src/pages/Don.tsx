import { useState } from 'react';
import { Copy, Check, MessageCircle } from 'lucide-react';
import { utiliserSite } from '../commun/Contexte';
import { Page, LienFleche } from '../commun/Elements';
import { operateurs, type Operateur } from '../contenus/association';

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
        {operateur.numero} · {etat === 'copie' ? t('copie') : t('copier')}
      </button>
      {etat === 'erreur' && <p role="status">{t('copieManuelle')}</p>}
    </div>
  );
}
export function Don() {
  const {
    t,
    contenus,
    coordonnees: { whatsapp, courriels },
  } = utiliserSite();
  const [montant, choisir] = useState(5000);
  const message = t('messageDon').replace('{montant}', String(montant));
  return (
    <Page titre={t('titreDon')} intro={contenus.textes.don || t('introductionDon')}>
      <div className="colonnes">
        <section className="espace">
          <h2>{t('contribution')}</h2>
          <fieldset>
            <legend>{t('montants')}</legend>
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
          <p>{t('montantLibre')}</p>
          {operateurs.map((op) => (
            <MoyenDon key={op.nom} operateur={op} />
          ))}
          {operateurs.length === 0 && <p className="avis">{t('numerosIndisponibles')}</p>}
          <a
            className="bouton"
            target="_blank"
            rel="noreferrer"
            href={whatsapp + '?text=' + encodeURIComponent(message)}
          >
            <MessageCircle size={20} />
            {t('demanderCoordonnees')}
          </a>
        </section>
        <section className="espace">
          <h2>{t('commentDonner')}</h2>
          <ol className="etapes">
            <li>{t('obtenirNumero')}</li>
            <li>{t('effectuerTransfert')}</li>
            <li>
              {t('conserverRecu')}{' '}
              <a className="lien" href={whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>{' '}
              ·{' '}
              <a className="lien" href={'mailto:' + courriels[0]}>
                E-mail
              </a>
            </li>
          </ol>
          <h3>{t('transparence')}</h3>
          <p>{t('securiteDon')}</p>
          <LienFleche vers="/contact?motif=don">{t('contacterAssociation')}</LienFleche>
        </section>
      </div>
    </Page>
  );
}
