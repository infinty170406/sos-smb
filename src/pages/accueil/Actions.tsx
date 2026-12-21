import { Link } from 'react-router-dom';
export function Actions() {
  return (
    <>
      <section className="layout-section section-sos-divided-columns tw:block">
        <div className="block-sos-divided-columns bg-sos divider-color-bg-white">
          <div className="container container-medium">
            <div className="content-above-columns">
              <p>
                <span className="weight-bold">
                  <strong>
                    <span className="color-white font-size-70">
                      {'Nos '}
                      <span className="text-underline">actions</span>
                    </span>
                  </strong>
                </span>
              </p>
            </div>
            <div className="divided-columns three-columns carousel-no">
              <div className="single-column">
                <div className="column-header tw:h-[200px]">
                  <h2 className="titre-affiche">
                    <strong>
                      <span className="font-size-70 color-yellow">
                        <span className="color-white">Écoute</span>
                        <br />
                      </span>
                    </strong>
                    <span className="color-white color-yellow">et soutien</span>
                  </h2>
                </div>
                <p>
                  <span className="color-white">
                    Prévention
                    <br />
                    {' et sensibilisation'}
                  </span>
                </p>
              </div>
              <div className="single-column">
                <div className="column-header tw:h-[200px]">
                  <h2 className="titre-affiche">
                    <strong>
                      <span className="font-size-70 color-yellow">
                        <span className="tw:text-white">
                          <span>Formation</span>
                        </span>
                      </span>
                    </strong>
                  </h2>
                </div>
                <p>
                  <span className="color-white">et renforcement des capacités</span>
                </p>
              </div>
              <div className="single-column">
                <div className="column-header tw:h-[200px] tw:bg-[url(/media/2ecdb2fe534cf7cfefbe.webp)]">
                  <p>
                    <strong>
                      <span className="color-white font-size-70">Écoute</span>
                    </strong>
                  </p>
                </div>
                <p>
                  <span className="color-white">Orientation vers un accompagnement adapté</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="layout-section section-sos-two-column tw:block">
        <div className="cf block-sos-two-column testimonial bg-white text-width-small">
          <div className="container container-medium">
            <div className="left-column">
              <div className="left-column-content">
                <h3 className="tw:text-center">
                  <span className="font-size-50 color-black color-green">
                    Favoriser le bien-être des femmes et des jeunes
                  </span>
                </h3>
                <p className="tw:text-center">
                  <span className="color-black">
                    SOS SMB encourage l’inclusion, l’éducation à la santé sexuelle et reproductive
                    et la lutte contre les{' '}
                    <span className="titre-dignite">violences basées sur le genre</span>, notamment
                    par l’autonomisation des jeunes et des filles.
                  </span>
                </p>
                <p className="tw:text-center">
                  <Link className="button" to="/ressources">
                    En savoir plus
                  </Link>
                </p>
              </div>
            </div>
            <div className="right-column">
              <div className="right-column-content">
                <img
                  src="/images/pexels/communaute-02.webp"
                  width={721}
                  height={1080}
                  alt="Photo illustrative d’un groupe en échange"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="layout-section section-sos-video-block tw:block">
        <div className="block-sos-video-block">
          <div className="video-top">
            <div className="container">
              <div className="video-top-wrap">
                <div className="video-left-text">
                  <p>
                    <strong>
                      <span className="font-size-25">Accompagner la santé mentale</span>
                    </strong>
                  </p>
                  <h2>
                    <span className="color-green">
                      <strong>
                        <span className="font-size-70">
                          {'Écouter, '}
                          <span className="text-underline">accompagner</span>
                          {' et rétablir'}
                        </span>
                      </strong>
                    </span>
                  </h2>
                </div>
                <div className="video-left-link">
                  <video
                    controls={true}
                    playsInline={true}
                    preload="none"
                    poster="/images/sos/presentation-sos-smb.webp"
                    aria-label="Présentation vidéo de SOS SMB"
                    width="960"
                    height="540"
                    src="/images/sos/presentation-sos-smb.mp4"
                  >
                    Votre navigateur ne permet pas de lire cette vidéo.
                  </video>
                </div>
              </div>
            </div>
          </div>
          <div className="video-bottom">
            <div className="container">
              <div className="bottom-text-small">
                <p>
                  {'« Écouter, accompagner, rétablir. » '}
                  <strong>– SOS SMB</strong>
                </p>
                <Link className="button" to="/ressources">
                  Nos domaines d’intervention
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="layout-section section-sos-two-column tw:block">
        <div className="cf block-sos-two-column fifty-fifty">
          <div className="container container-medium">
            <div className="left-column bg-mint">
              <div className="left-column-content">
                <h2 className="titre-affiche">
                  <span className="font-size-30">Notre histoire</span>
                  <br />
                  <span className="font-size-50">Une initiative née à Yaoundé</span>
                </h2>
                <div>
                  <div>
                    <p>
                      En mai 2020, une randonnée au mont Eloumden a réuni des élèves et des
                      étudiants autour de la gestion du stress et des émotions. Cette initiative de
                      Kloran Sardou Ukpong a donné naissance à SOS SMB.
                    </p>
                    <Link className="button" to="/association#histoire">
                      DÉCOUVRIR
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="right-column bg-mint">
              <div className="right-column-content">
                <img
                  className="alignnone"
                  src="/images/pexels/formation-10.webp"
                  width={1440}
                  height={960}
                  alt="Photo illustrative de jeunes réunis"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
