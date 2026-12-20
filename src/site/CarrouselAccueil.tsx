import { useRef } from 'react';
import { articlesAccueil } from './articlesAccueil';

export function CarrouselAccueil() {
  const piste = useRef<HTMLDivElement>(null);

  function defiler(sens: number) {
    const element = piste.current;
    if (!element) return;
    const carte = element.querySelector<HTMLElement>('.single-slide');
    element.scrollBy({
      left: sens * (carte?.offsetWidth || element.clientWidth),
      behavior: 'smooth',
    });
  }

  return (
    <>
      <button
        className="slick-prev-custom sos-precedent"
        type="button"
        aria-label="Articles précédents"
        onClick={() => defiler(-1)}
      />
      <div
        ref={piste}
        className="strongminds-carousel sos-piste tw:flex tw:overflow-x-auto tw:snap-x"
        tabIndex={0}
        aria-label="Articles à découvrir"
      >
        {articlesAccueil.map((article, index) => (
          <div className="single-slide tw:shrink-0 tw:snap-start" key={index}>
            {article.image ? (
              <a className="sos-image-sans-lien">
                <div className="thumbnail-wrap">
                  <div className="thumbnail-under" />
                  <img
                    src={article.image}
                    className="attachment-card-square size-card-square wp-post-image"
                    alt="Illustration sur la santé mentale"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bebas font-size-35 color-blue line-height-1 weight-regular">
                  {article.titre}
                </h3>
              </a>
            ) : (
              <a href="/actualites">
                <h3 className="font-bebas font-size-35 color-blue line-height-1 weight-regular">
                  {article.titre}
                </h3>
              </a>
            )}
            <p>{article.resume}</p>
            <a href="/actualites">DÉCOUVRIR</a>
          </div>
        ))}
      </div>
      <button
        className="slick-next-custom sos-suivant"
        type="button"
        aria-label="Articles suivants"
        onClick={() => defiler(1)}
      />
    </>
  );
}
