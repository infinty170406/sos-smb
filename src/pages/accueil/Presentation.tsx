import { Link } from 'react-router-dom';
const axes = [
  {
    titre: 'sensibilisation',
    texte:
      'Nous proposons des ressources éducatives et des activités de sensibilisation à la santé mentale.',
    vers: '/programmes#prevention',
  },
  {
    titre: 'partenariats',
    texte:
      'Nous encourageons les collaborations avec les communautés, les institutions et les professionnels.',
    vers: '/programmes#partenariats',
  },
  {
    titre: 'plaidoyer',
    texte: 'Nous soutenons l’intégration de la santé mentale dans les politiques de développement.',
    vers: '/programmes#partenariats',
  },
  {
    titre: 'formation',
    texte:
      'Nous développons des ateliers pratiques et renforçons les capacités des personnes et des communautés.',
    vers: '/programmes#formation',
  },
];
export function Presentation() {
  return (
    <>
      <section className="layout-section section-sos-hero tw:block">
        <div
          id="banniere-accueil"
          className="block-sos-hero text-top background-position-bottom-left height-fixed"
        >
          <div className="container">
            <div className="main-text">
              <p> </p>
              <p> </p>
              <p> </p>
              <p className="tw:text-right">
                <strong>
                  <span className="color-white font-size-70">
                    Parce que
                    <br />
                    {' la santé est'}
                    <br />
                    {' d’abord '}
                  </span>
                </strong>
                <strong>
                  <span className="color-white font-size-70">
                    mentale
                    <br />
                    {' pour tous.'}
                  </span>
                </strong>
              </p>
            </div>
            <div className="side-text">
              <p className="tw:text-center">
                <strong>
                  <span className="color-white font-size-25">
                    SOS SMB vous écoute et vous accompagne. Besoin d’aide ? 670 069 084 / 691 301
                    464.
                  </span>
                </strong>
              </p>
              <p className="tw:text-center">
                <a className="button" href="tel:+237670069084">
                  NOUS CONTACTER
                </a>
              </p>
            </div>
          </div>
          <img src="/media/2fd55d598ac69559168a.svg" className="left-flourish" alt="" />
          <div className="hero-gradient-wrap"></div>
        </div>
      </section>
      <section className="layout-section section-sos-two-column tw:block">
        <div className="cf block-sos-two-column two-columns-text">
          <div className="container container-medium">
            <div className="left-column">
              <div className="left-column-content">
                <p>
                  <strong>
                    <span className="font-size-25">NOTRE MISSION</span>
                  </strong>
                </p>
                <p>
                  <span className="font-size-70 color-green">
                    <strong>
                      {'SOS SMB favorise l’accès à '}
                      <span className="text-underline">l’écoute</span>
                      {' et au soutien psychologique au Cameroun.'}
                    </strong>
                  </span>
                </p>
                <p> </p>
                <Link className="button button-green" to="/association">
                  QUI SOMMES-NOUS
                </Link>
              </div>
            </div>
            <div className="right-column">
              <div className="right-column-content">
                <p>
                  <strong>Écouter</strong>
                  {' les personnes et les communautés dans un esprit de bienveillance.'}
                </p>
                <p>
                  <strong>Prévenir les difficultés</strong>
                  {' par la sensibilisation, l’éducation et l’accompagnement.'}
                </p>
                <p>
                  <strong>Mobiliser les jeunes</strong>
                  {' les familles et les acteurs locaux autour du bien-être mental.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="layout-section section-sos-divided-columns tw:block">
        <div className="block-sos-divided-columns bg-sos divider-color-bg-yellow">
          <div className="container container-medium">
            <div className="content-above-columns">
              <h2>
                <span className="font-size-50 color-white">Nos axes d’action</span>
              </h2>
            </div>
            <div className="divided-columns four-columns carousel-no">
              {axes.map(({ titre, texte, vers }) => (
                <div
                  className={titre === 'plaidoyer' ? 'single-column axe-dignite' : 'single-column'}
                  key={titre}
                >
                  <p>
                    <span className="font-bebas color-white font-size-35">{titre}</span>
                  </p>
                  <p>
                    <span className="color-white">{texte}</span>
                  </p>
                  <p>
                    <span className="font-bebas font-size-25">
                      <Link
                        className="yellow-bebas"
                        to={vers}
                        aria-label={'En savoir plus — ' + titre}
                      >
                        EN SAVOIR PLUS
                      </Link>
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="layout-section section-sos-two-column tw:block">
        <div className="cf block-sos-two-column text-and-button">
          <div className="container">
            <div className="left-column">
              <div className="left-column-content">
                <p>
                  <strong>
                    <span className="font-size-25">
                      Retrouvez nos actualités et ressources de sensibilisation.
                    </span>
                  </strong>
                </p>
              </div>
            </div>
            <div className="right-column">
              <div className="right-column-content">
                <Link to="/ressources" className="button button-green">
                  S’informer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
