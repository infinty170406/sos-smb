import {
  ArrowRight,
  BookOpen,
  HandHeart,
  UsersRound,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useId, useRef, useState } from 'react';
import { utiliserSite, utiliserTitre } from '../commun/Contexte';
import { BoutonAide, Etiquette, LienFleche } from '../commun/Elements';
import '../styles/structure-reference.css';
import '../styles/accueil.css';

// Structure adaptée des sections hero, two-column, divided-columns et carousel du HTML fourni.
function Banniere() {
  const { t, contenus } = utiliserSite();
  const titre = useId();
  return (
    <section className="banniere" aria-labelledby={titre}>
      <img className="fond-banniere" src="/images/ecoute.webp" alt="" width="1984" height="794" />
      <div className="voile-banniere" aria-hidden="true" />
      <motion.div
        className="contenu-banniere"
        initial={{ opacity: 0.3 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="texte-principal">
          <h1 id={titre}>
            {t('debutSlogan')} {t('milieuSlogan')}
            {t('finSlogan')}
          </h1>
        </div>
        <div className="texte-lateral">
          <p>{contenus.textes.accueil || t('introduction')}</p>
          <BoutonAide />
        </div>
      </motion.div>
    </section>
  );
}

function ActualitesAccueil() {
  const { t, contenus, langue } = utiliserSite();
  const piste = useRef<HTMLDivElement>(null);
  const [position, definirPosition] = useState({ debut: true, fin: false });
  useEffect(() => {
    const element = piste.current;
    if (!element) return;
    function mesurer() {
      if (!element) return;
      definirPosition({
        debut: element.scrollLeft <= 1,
        fin: element.scrollLeft + element.clientWidth >= element.scrollWidth - 1,
      });
    }
    const observation = new ResizeObserver(mesurer);
    observation.observe(element);
    mesurer();
    return () => observation.disconnect();
  }, [contenus.actualites.length]);
  if (!contenus.actualites.length) return null;
  function defiler(sens: number) {
    const element = piste.current;
    if (!element) return;
    element.scrollBy({
      left: sens * element.clientWidth * 0.8,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }
  return (
    <section className="actualites-reference section">
      <div className="conteneur">
        <div className="entete-actualites">
          <h2>{t('vieAssociation')}</h2>
          <div className="commandes-carrousel">
            <button
              type="button"
              onClick={() => defiler(-1)}
              disabled={position.debut}
              aria-label={langue === 'fr' ? 'Articles précédents' : 'Previous articles'}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => defiler(1)}
              disabled={position.fin}
              aria-label={langue === 'fr' ? 'Articles suivants' : 'Next articles'}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
        <div
          className="piste-actualites"
          ref={piste}
          onScroll={(e) => {
            const el = e.currentTarget;
            definirPosition({
              debut: el.scrollLeft <= 1,
              fin: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
            });
          }}
        >
          {contenus.actualites.map((article) => (
            <article key={article.id}>
              <Link to={'/actualites/' + article.id}>
                {article.image && <img src={article.image} alt="" loading="lazy" />}
                <span>{article.categorie}</span>
                <h3>{article.titre}</h3>
                <ArrowRight aria-hidden />
              </Link>
            </article>
          ))}
        </div>
        <LienFleche vers="/actualites">{t('toutesActualites')}</LienFleche>
      </div>
    </section>
  );
}

export function Accueil() {
  const { t, contenus } = utiliserSite();
  utiliserTitre(t('titreAccueil'), t('descriptionAccueil'));
  const axes = [
    { icone: HandHeart, titre: t('ecoute'), texte: t('resumeEcoute') },
    { icone: BookOpen, titre: t('sensibilisation'), texte: t('resumeSensibilisation') },
    { icone: UsersRound, titre: t('formation'), texte: t('resumeFormation') },
  ];
  return (
    <div className="accueil-reference">
      <Banniere />
      <section className="deux-colonnes conteneur section">
        <div>
          <Etiquette>{t('association')}</Etiquette>
          <h2>
            {t('santeMentale')} {t('droitTous')}
          </h2>
          <Link className="bouton" to="/association">
            {t('decouvrirHistoire')}
          </Link>
        </div>
        <div className="texte-deux-colonnes">
          <p>{contenus.textes.mission || t('resumeAssociation')}</p>
          <p>{t('texteVision')}</p>
        </div>
      </section>
      <section className="programmes-reference section">
        <div className="conteneur">
          <h2>{t('aVosCotes')}</h2>
          <div className="colonnes-divisees">
            {axes.map(({ icone: Icone, titre, texte }) => (
              <div key={titre}>
                <Icone size={38} strokeWidth={1.7} aria-hidden />
                <h3>{titre}</h3>
                <p>{texte}</p>
              </div>
            ))}
          </div>
          <LienFleche vers="/programmes">{t('tousProgrammes')}</LienFleche>
        </div>
      </section>
      <section className="deux-colonnes image-reference conteneur section">
        <img
          src="/images/groupe.webp"
          alt={t('illustrationCercle')}
          width="1536"
          height="1024"
          loading="lazy"
        />
        <div>
          <h2>{t('valeurs')}</h2>
          <p>{t('texteValeurs')}</p>
          <LienFleche vers="/association">{t('decouvrirHistoire')}</LienFleche>
        </div>
      </section>
      <ActualitesAccueil />
      <section className="engagement-reference section">
        <div className="conteneur">
          <h2>{t('agir')}</h2>
          <div className="actions-reference">
            <Link className="bouton clair" to="/contact?motif=benevolat">
              {t('devenirBenevole')}
            </Link>
            <Link className="bouton contour" to="/don">
              {t('faireDon')} <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
