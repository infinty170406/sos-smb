import { utiliserSite } from '../commun/Contexte';
import { Page, Etiquette, LienFleche } from '../commun/Elements';
import { Formulaire } from '../commun/Formulaire';
import { proposerTemoignage } from '../services/api';

function Temoignages() {
  const { t, contenus } = utiliserSite();
  return (
    <section id="temoignages" className="colonnes pt-16">
      <div className="espace">
        <h2>{t('partagerExperience')}</h2>
        <p>{t('invitationTemoignage')}</p>
        {contenus.temoignages.map(({ auteur, texte }, i) => (
          <blockquote className="avis" key={i}>
            {texte}
            <cite className="block mt-2">— {auteur}</cite>
          </blockquote>
        ))}
      </div>
      <Formulaire
        libelle={t('proposerTemoignage')}
        consentement={t('autorisationTemoignage')}
        succes={t('confirmationTemoignage')}
        envoyer={(donnees) =>
          proposerTemoignage({
            auteur: String(donnees.get('auteur')).trim(),
            texte: String(donnees.get('texte')).trim(),
            consentement: donnees.has('consentement'),
          })
        }
      >
        <label>
          {t('pseudonyme')}
          <input name="auteur" maxLength={70} required />
        </label>
        <label>
          {t('votreTemoignage')}
          <textarea
            name="texte"
            required
            maxLength={2000}
            rows={5}
            placeholder={t('conseilTemoignage')}
          />
        </label>
      </Formulaire>
    </section>
  );
}
export function Association() {
  const { t, contenus } = utiliserSite();
  return (
    <Page
      titre={t('association')}
      intro={contenus.textes.association || t('presentationAssociation')}
    >
      <section className="colonnes">
        <div className="espace">
          <img src="/images/groupe.webp" width="1536" height="1024" alt={t('illustrationGroupe')} />
          {contenus.equipe.length > 0 && (
            <>
              <h2>{t('equipe')}</h2>
              {contenus.equipe.map((membre) => (
                <div key={membre.nom}>
                  {membre.image && <img src={membre.image} loading="lazy" alt="" width="116" />}
                  <h3>{membre.nom}</h3>
                  <p>{membre.fonction}</p>
                </div>
              ))}
            </>
          )}
        </div>
        <div className="espace">
          <div>
            <Etiquette>{t('histoire')}</Etiquette>
            <h2>{t('randonnee')}</h2>
          </div>
          <p>{t('origine')}</p>
          <h3>{t('vision')}</h3>
          <p>{t('texteVision')}</p>
          <h3>{t('valeurs')}</h3>
          <p>{t('texteValeurs')}</p>
          <LienFleche vers="/programmes">{t('axes')}</LienFleche>
        </div>
      </section>
      <Temoignages />
    </Page>
  );
}
