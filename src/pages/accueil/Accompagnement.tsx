import { Link } from 'react-router-dom';
export function Accompagnement() {
  return (
    <>
      <section className="layout-section section-sos-two-column tw:block">
        <div className="cf block-sos-two-column fifty-fifty">
          <div className="container container-medium">
            <div className="left-column bg-sos">
              <div className="left-column-content">
                <p>
                  <strong>
                    <span className="color-yellow">Santé mentale · Repères · Prévention</span>
                  </strong>
                </p>
                <h2 className="titre-affiche">
                  <span className="color-white">
                    Une approche globale pour promouvoir la santé mentale et le bien-être.
                  </span>
                </h2>
                <p>
                  <span className="color-white">
                    Née en mai 2020 à Yaoundé, SOS SMB associe écoute, accompagnement, éducation et
                    formation.
                  </span>
                </p>
                <p>
                  <span className="font-size-30">
                    <strong>
                      <span className="color-yellow">Écoute</span>
                    </strong>{' '}
                  </span>
                  <span className="color-white">
                    {'et soutien pour les personnes et les communautés qui en ont besoin. '}
                  </span>
                </p>
                <Link className="button" to="/programmes">
                  Découvrir nos actions
                </Link>
                <p>
                  <span className="color-white weight-light">
                    <em>{'Une association engagée au Cameroun. '}</em>
                  </span>
                </p>
                <p>
                  <em>
                    <span className="color-white font-size-18 weight-light">
                      {
                        'Les informations proposées sensibilisent à la santé mentale. Pour un accompagnement adapté, contactez l’association. '
                      }
                    </span>
                  </em>
                </p>
              </div>
            </div>
            <div className="right-column bg-sos">
              <div className="right-column-content">
                <div>
                  <img
                    className="aligncenter"
                    src="/images/pexels/ecoute-01.webp"
                    width={720}
                    height={1080}
                    alt="Photo illustrative d’une conversation"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="layout-section section-sos-two-column tw:block">
        <div className="cf block-sos-two-column testimonial bg-mint text-width-small">
          <div className="container container-medium">
            <div className="left-column">
              <div className="left-column-content">
                <h2 className="titre-affiche tw:text-center">
                  <span className="color-green">{'La santé mentale est un droit pour tous '}</span>
                </h2>
                <p className="tw:text-center">
                  Notre vision est celle d’une société inclusive et solidaire où chacun peut accéder
                  à l’écoute, à l’éducation et au soutien psychologique sans stigmatisation.
                </p>

                <p className="tw:text-center">
                  <Link className="button" to="/association#vision">
                    Découvrir notre vision
                  </Link>
                </p>
              </div>
            </div>
            <div className="right-column">
              <div className="right-column-content">
                <img
                  src="/images/pexels/communaute-03.webp"
                  width={1440}
                  height={960}
                  alt="Photo illustrative d’un groupe en échange"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="layout-section section-sos-hero tw:block">
        <div
          id="banniere-groupe"
          className="block-sos-hero text-left background-position-top-center height-fixed"
        >
          <div className="container container-medium">
            <div className="main-text">
              <p>
                <strong>
                  <span className="color-white font-size-70">Une santé mentale accessible</span>
                </strong>
              </p>
              <p>
                <strong>
                  <span className="color-white font-size-25">
                    pour les personnes et les communautés au Cameroun.
                  </span>
                </strong>
              </p>
            </div>
          </div>
          <img src="/media/2fd55d598ac69559168a.svg" className="right-flourish" alt="" />
          <div className="hero-gradient-wrap"></div>
        </div>
      </section>
    </>
  );
}
