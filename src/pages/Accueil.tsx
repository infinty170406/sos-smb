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
          <span>{t('Écouter', 'Listen')}</span>
          <span>{t('Accompagner', 'Support')}</span>
          <span>{t('Rétablir', 'Restore')}</span>
        </p>
        <h1 id={titre}>
          {t('Parce que la santé', 'Because health')}
          <br />
          {t('est d’abord ', 'starts with ')}
          <span>
            {t('mentale.', 'the mind.')}
            <svg viewBox="0 0 302 22" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M3 17C50 4 136 -1 218 3C243 4 293 9 300 14C301 16 292 14 287 15C267 13 211 9 190 10C202 10 257 13 263 16C198 11 106 11 39 18L6 22C0 22 -2 19 3 17Z"
                fill="currentColor"
              />
            </svg>
          </span>
        </h1>
        <p className="introduction">
          {contenus.textes.accueil ||
            t(
              'SOS SMB vous écoute et vous accompagne pour prendre soin de votre santé mentale au Cameroun.',
              'In Cameroon, SOS SMB listens and supports you as you care for your mental health and well-being.',
            )}
        </p>
        <div className="actions">
          <BoutonAide />
          <Link className="bouton contour" to="/programmes">
            {t('Nos programmes', 'Our programs')}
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
  utiliserTitre(
    t(
      'Santé mentale et bien-être pour tous au Cameroun',
      'Mental health and well-being for all in Cameroon',
    ),
    t(
      'Retrouvez les programmes de SOS SMB à Yaoundé, ses ressources et sa ligne d’écoute.',
      'Explore our support line, programs and resources in Yaoundé.',
    ),
  );
  const axes = [
    {
      icone: HandHeart,
      titre: t('Écoute et soutien', 'Listening and support'),
      texte: t(
        'Trouver une personne à qui parler, pour soi ou pour un proche.',
        'Find someone to speak to for yourself or a loved one.',
      ),
    },
    {
      icone: BookOpen,
      titre: t('Sensibilisation', 'Awareness'),
      texte: t(
        'Ouvrir la discussion à l’école, au travail et dans nos quartiers.',
        'Start conversations in schools, workplaces and local communities.',
      ),
    },
    {
      icone: UsersRound,
      titre: t('Formation', 'Training'),
      texte: t(
        'Donner aux familles et aux professionnels des outils pour accompagner les autres.',
        'Equip families and professionals to support others.',
      ),
    },
  ];
  return (
    <>
      <Banniere />
      <section className="conteneur mission">
        <div>
          <Etiquette>{t('Qui sommes-nous ?', 'About us')}</Etiquette>
          <h2>
            {t('La santé mentale,', 'Mental health,')}{' '}
            <span className="text-espoir">{t('un droit pour tous', 'a right for all')}</span>
          </h2>
          <p>
            {contenus.textes.mission ||
              t(
                'SOS Santé Mentale et Bien-Être pour Tous est une association camerounaise née à Yaoundé en 2020. Nous agissons avec les jeunes, les familles et les communautés pour que chacun puisse être écouté sans jugement.',
                'SOS Mental Health and Well-Being for All is a Cameroonian association founded in Yaoundé in 2020. We work with young people, families and communities so everyone can be heard without judgement.',
              )}
          </p>
          <LienFleche vers="/association">
            {t('Découvrir notre histoire', 'Discover our history')}
          </LienFleche>
        </div>
        <div className="photo-mission">
          <img
            src="/images/groupe.webp"
            alt={t(
              'Illustration d’un cercle de discussion en plein air',
              'Illustration of an outdoor discussion circle',
            )}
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
          <Etiquette>{t('Nos programmes', 'Our programs')}</Etiquette>
          <h2>{t('À vos côtés, au quotidien', 'By your side every day')}</h2>
          <div className="axes">
            {axes.map(({ icone: Icone, titre, texte }) => (
              <div key={titre}>
                <Icone size={40} strokeWidth={1.7} />
                <h3>{titre}</h3>
                <p>{texte}</p>
              </div>
            ))}
          </div>
          <LienFleche vers="/programmes">{t('Tous nos programmes', 'All programs')}</LienFleche>
        </div>
      </section>
      {contenus.actualites.length > 0 && (
        <section className="conteneur section">
          <Etiquette>{t('Actualités', 'News')}</Etiquette>
          <h2>{t('La vie de l’association', 'Inside SOS SMB')}</h2>
          <div className="articles-accueil">
            {contenus.actualites.slice(0, 3).map((article) => (
              <Link key={article.id} to={'/actualites/' + article.id}>
                <span>{article.categorie}</span>
                <h3>{article.titre}</h3>
                <ArrowRight aria-hidden />
              </Link>
            ))}
          </div>
          <LienFleche vers="/actualites">{t('Toutes les actualités', 'All news')}</LienFleche>
        </section>
      )}
      <section className="engagement">
        <div className="conteneur">
          <h2>{t('Agir avec SOS SMB', 'Get involved with SOS SMB')}</h2>
          <div className="actions">
            <Link className="bouton clair" to="/contact?motif=benevolat">
              {t('Devenir bénévole', 'Volunteer')}
            </Link>
            <Link className="bouton contour" to="/don">
              {t('Faire un don', 'Donate')}
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
