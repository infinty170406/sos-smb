import { utiliserSite } from '../commun/Contexte';
import { Page, Etiquette, LienFleche } from '../commun/Elements';
import { Formulaire } from '../commun/Formulaire';
import { proposerTemoignage } from '../services/api';

function Temoignages() {
  const { t, contenus } = utiliserSite();
  return (
    <section id="temoignages" className="colonnes pt-16">
      <div className="espace">
        <h2>{t('Partager votre expérience', 'Share your experience')}</h2>
        <p>
          {t(
            'Vous avez participé à une activité de SOS SMB ? Racontez ce que vous en retenez. Les témoignages sont relus par l’équipe avant toute publication.',
            'Have you joined a SOS SMB activity? Tell us what you took away from it. Stories are reviewed by our team before publication.',
          )}
        </p>
        {contenus.temoignages.map(({ auteur, texte }, i) => (
          <blockquote className="avis" key={i}>
            {texte}
            <cite className="block mt-2">— {auteur}</cite>
          </blockquote>
        ))}
      </div>
      <Formulaire
        libelle={t('Proposer mon témoignage', 'Submit my story')}
        consentement={t(
          'J’autorise SOS SMB à publier ce témoignage avec le nom choisi après validation.',
          'I authorise SOS SMB to publish my story under the chosen name after review.',
        )}
        succes={t(
          'Votre témoignage a été transmis pour modération.',
          'Your story has been submitted for moderation.',
        )}
        envoyer={(donnees) =>
          proposerTemoignage({
            auteur: String(donnees.get('auteur')).trim(),
            texte: String(donnees.get('texte')).trim(),
            consentement: donnees.has('consentement'),
          })
        }
      >
        <label>
          {t('Prénom ou pseudonyme', 'First name or nickname')}
          <input name="auteur" maxLength={70} required />
        </label>
        <label>
          {t('Votre témoignage', 'Your story')}
          <textarea
            name="texte"
            required
            maxLength={2000}
            rows={5}
            placeholder={t(
              'Ne mentionnez ni coordonnées ni noms de tiers.',
              'Please omit contact details and other people’s names.',
            )}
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
      titre={t('Qui sommes-nous ?', 'About us')}
      intro={
        contenus.textes.association ||
        t(
          'SOS Santé Mentale et Bien-Être pour Tous est une association camerounaise qui œuvre pour l’accès à l’écoute, à l’information et au soutien psychologique.',
          'SOS Mental Health and Well-Being for All is a Cameroonian association working to make listening, information and psychological support accessible.',
        )
      }
    >
      <section className="colonnes">
        <div className="espace">
          <img
            src="/images/groupe.webp"
            width="1536"
            height="1024"
            alt={t('Illustration d’un échange en groupe', 'Illustration of a group conversation')}
          />
          {contenus.equipe.length > 0 && (
            <>
              <h2>{t('Notre équipe', 'Our team')}</h2>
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
            <Etiquette>{t('Notre histoire', 'Our story')}</Etiquette>
            <h2>{t('Une randonnée à Yaoundé', 'A hike in Yaoundé')}</h2>
          </div>
          <p>
            {t(
              'En mai 2020, des élèves et étudiants se retrouvent au mont Eloumden pour parler de la pression des examens. Kloran Sardou Ukpong, alors étudiant en psychologie, lance cette initiative qui donnera naissance à SOS SMB.',
              'In May 2020, students met on Mount Eloumden to discuss exam pressure. Kloran Sardou Ukpong, then a psychology student, started the initiative that would become SOS SMB.',
            )}
          </p>
          <h3>{t('Notre vision', 'Our vision')}</h3>
          <p>
            {t(
              'Une société où chaque personne peut prendre soin de sa santé mentale sans subir de discrimination. Nous portons cette ambition dans les écoles, les familles, les lieux de travail et les politiques publiques.',
              'A society where everyone can look after their mental health without discrimination. We champion this in schools, families, workplaces and public policy.',
            )}
          </p>
          <h3>{t('Nos valeurs', 'Our values')}</h3>
          <p>
            {t(
              'Empathie, confidentialité, bienveillance, inclusion, respect, engagement, solidarité, égalité, intégrité et diversité guident notre travail.',
              'Empathy, confidentiality, kindness, inclusion, respect, commitment, solidarity, equality, integrity and diversity guide our work.',
            )}
          </p>
          <LienFleche vers="/programmes">
            {t('Nos axes d’intervention', 'Our areas of work')}
          </LienFleche>
        </div>
      </section>
      <Temoignages />
    </Page>
  );
}
