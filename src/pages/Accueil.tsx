import { ArrowRight, BookOpen, HandHeart, UsersRound } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useId } from 'react';
import { utiliserSite, utiliserTitre } from '../commun/Contexte';
import { BoutonAide, Etiquette, LienFleche } from '../commun/Elements';
import '../styles/accueil.css';

function Banniere() {
  const { t, contenus } = utiliserSite();
  const titre = useId();
  return (
    <section className="banniere" aria-labelledby={titre}>
      <img className="fond" src="/images/ecoute.webp" alt="" width="1984" height="794" />
      <motion.div
        className="conteneur"
        initial={{ opacity: 0.3, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.52, ease: 'easeOut' }}
      >
        <p className="devise">
          <span>{t('ecouter')}</span>
          <span>{t('accompagner')}</span>
          <span>{t('retablir')}</span>
        </p>
        <h1 id={titre}>
          {t('debutSlogan')}
          <br />
          {t('milieuSlogan')}
          <span>
            {t('finSlogan')}
            <svg viewBox="0 0 302 22" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M3 17C50 4 136 -1 218 3C243 4 293 9 300 14C301 16 292 14 287 15C267 13 211 9 190 10C202 10 257 13 263 16C198 11 106 11 39 18L6 22C0 22 -2 19 3 17Z"
                fill="currentColor"
              />
            </svg>
          </span>
        </h1>
        <p className="introduction">{contenus.textes.accueil || t('introduction')}</p>
        <div className="actions">
          <BoutonAide />
          <Link className="bouton contour" to="/programmes">
            {t('nosProgrammes')}
            <ArrowRight size={19} />
          </Link>
        </div>
      </motion.div>
      <svg aria-hidden="true" className="courbe" viewBox="0 0 1440 62" preserveAspectRatio="none">
        <path d="M0 17C345 95 1010 -18 1440 15V64H0Z" fill="white" />
      </svg>
    </section>
  );
}
export function Accueil() {
  const { t, contenus } = utiliserSite();
  utiliserTitre(t('titreAccueil'), t('descriptionAccueil'));
  const axes = [
    {
      icone: HandHeart,
      titre: t('ecoute'),
      texte: t('resumeEcoute'),
    },
    {
      icone: BookOpen,
      titre: t('sensibilisation'),
      texte: t('resumeSensibilisation'),
    },
    {
      icone: UsersRound,
      titre: t('formation'),
      texte: t('resumeFormation'),
    },
  ];
  return (
    <>
      <Banniere />
      <section className="conteneur mission">
        <div>
          <Etiquette>{t('association')}</Etiquette>
          <h2>
            {t('santeMentale')} <span className="text-espoir">{t('droitTous')}</span>
          </h2>
          <p>{contenus.textes.mission || t('resumeAssociation')}</p>
          <LienFleche vers="/association">{t('decouvrirHistoire')}</LienFleche>
        </div>
        <div className="photo-mission">
          <img
            src="/images/groupe.webp"
            alt={t('illustrationCercle')}
            width="1536"
            height="1024"
            loading="lazy"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 88 89"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
          >
            <path d="M53 57Q37 39 13 27M75 41Q70 17 66 6M35 79Q20 75 5 76" />
          </svg>
        </div>
      </section>
      <section className="bg-creme section">
        <div className="conteneur">
          <Etiquette>{t('nosProgrammes')}</Etiquette>
          <h2>{t('aVosCotes')}</h2>
          <div className="axes">
            {axes.map(({ icone: Icone, titre, texte }) => (
              <div key={titre}>
                <Icone size={40} strokeWidth={1.7} />
                <h3>{titre}</h3>
                <p>{texte}</p>
              </div>
            ))}
          </div>
          <LienFleche vers="/programmes">{t('tousProgrammes')}</LienFleche>
        </div>
      </section>
      {contenus.actualites.length > 0 && (
        <section className="conteneur section">
          <Etiquette>{t('actualites')}</Etiquette>
          <h2>{t('vieAssociation')}</h2>
          <div className="articles-accueil">
            {contenus.actualites.slice(0, 3).map((article) => (
              <Link key={article.id} to={'/actualites/' + article.id}>
                <span>{article.categorie}</span>
                <h3>{article.titre}</h3>
                <ArrowRight aria-hidden />
              </Link>
            ))}
          </div>
          <LienFleche vers="/actualites">{t('toutesActualites')}</LienFleche>
        </section>
      )}
      <section className="engagement">
        <div className="conteneur">
          <h2>{t('agir')}</h2>
          <div className="actions">
            <Link className="bouton clair" to="/contact?motif=benevolat">
              {t('devenirBenevole')}
            </Link>
            <Link className="bouton contour" to="/don">
              {t('faireDon')}
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
