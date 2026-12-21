import { Link } from 'react-router-dom';
import { Banniere, Texte, Colonnes, Invitation } from '../composants/Sections';
import { Carrousel } from '../composants/Carrousel';
import { programmes } from '../contenus/programmesSite';
import { cartesProgrammes } from '../contenus/cartesProgrammes';
import { Questions } from '../fonctionnalites/Questions';

export function Programmes({ intro }: { intro?: string }) {
  const {
    banniere,
    soutien,
    prevention,
    invitation,
    formation,
    ateliers,
    communautes,
    publics,
    partenariats,
  } = programmes;
  return (
    <>
      <Banniere image="ecoute-03" titre={banniere.titre} intro={intro || banniere.texte} />
      <Colonnes
        id="soutien"
        gauche={
          <>
            <p>
              <strong className="font-size-25">{soutien.surtitre}</strong>
            </p>
            <p>
              <strong className="font-size-70 color-green">{soutien.titre}</strong>
            </p>
            <p>{soutien.textes[0]}</p>
          </>
        }
      >
        <p>
          <strong>{soutien.textes[1]}</strong>
        </p>
      </Colonnes>
      <Texte fond="sos" id="prevention">
        <h2>
          <span className="font-size-50 color-white">{prevention.titre}</span>
        </h2>
        {prevention.textes.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </Texte>
      <Invitation texte={invitation.texte} />
      <Banniere
        id="formation"
        secondaire
        image="formation-10"
        titre={formation.titre}
        decor="left"
      />
      <Texte fond="sos">
        <h2>
          <span className="font-size-50 color-white">{ateliers.titre}</span>
        </h2>
        {ateliers.textes.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <Link className="button" to="/contact?motif=formation">
          Demander une formation
        </Link>
      </Texte>
      <section id="communautes" className="layout-section section-sos-video-block">
        <div className="block-sos-video-block">
          <div className="video-top">
            <div className="container">
              <div className="video-top-wrap">
                <div className="video-left-text">
                  <p>
                    <strong className="font-size-25">{communautes.texte}</strong>
                  </p>
                  <h2>
                    <strong className="color-green font-size-70">{communautes.titre}</strong>
                  </h2>
                </div>
                <div className="video-left-link">
                  <img src="/images/pexels/formation-03.webp" alt="" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          <div className="video-bottom">
            <div className="container">
              <div className="bottom-text-small">
                <Link className="button" to="/contact">
                  Nous contacter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Invitation id="publics" texte={publics.texte} />
      <Carrousel cartes={cartesProgrammes} nom="Nos programmes" />
      <Texte fond="sos" large id="partenariats">
        <h2>
          <span className="font-size-50 color-white titre-dignite">{partenariats.titre}</span>
        </h2>
        <p>{partenariats.textes[0]}</p>
        <ul>
          {partenariats.textes.slice(1).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Texte>
      <Colonnes
        id="faq"
        format="fifty-fifty"
        gauche={
          <>
            <h2 className="color-green">Questions fréquentes</h2>
            <Link className="button button-green" to="/contact">
              Nous contacter
            </Link>
          </>
        }
      >
        <Questions />
      </Colonnes>
    </>
  );
}
