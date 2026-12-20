import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

interface Carte {
  titre: string;
  resume: string;
  image: string;
  vers?: string;
}
const lot = 6;
export function Carrousel({ cartes, nom }: { cartes: Carte[]; nom: string }) {
  const piste = useRef<HTMLDivElement>(null);
  const [limite, definirLimite] = useState(lot);
  const [debut, definirDebut] = useState(true);
  const [fin, definirFin] = useState(false);
  function suivrePosition() {
    const el = piste.current;
    if (!el) return;
    definirDebut(el.scrollLeft <= 1);
    const restant = el.scrollWidth - el.scrollLeft - el.clientWidth;
    if (el.scrollLeft > 1 && restant < el.clientWidth * 0.6 && limite < cartes.length)
      definirLimite((n) => Math.min(cartes.length, n + lot));
    definirFin(restant <= 1 && limite >= cartes.length);
  }
  function avancer(sens: number) {
    const el = piste.current;
    if (!el) return;
    const pas =
      el.children[1]?.getBoundingClientRect().left - el.children[0]?.getBoundingClientRect().left;
    el.scrollBy({
      left: sens * (pas || el.clientWidth),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }
  return (
    <section className="layout-section section-sos-carousel" aria-label={nom}>
      <div className="block-sos-carousel cf thumbnail-circular">
        <div className="container">
          <div className="carousel-container">
            <button
              className="carrousel-precedent"
              type="button"
              aria-label="Précédent"
              disabled={debut}
              onClick={() => avancer(-1)}
            >
              ‹
            </button>
            <div
              className="sos-carousel sos-piste tw:flex tw:overflow-x-auto tw:snap-x tw:snap-mandatory tw:scrollbar-none"
              ref={piste}
              tabIndex={0}
              onScroll={suivrePosition}
            >
              {cartes.slice(0, limite).map(({ titre, image, resume, vers }) => (
                <div key={titre} className="single-slide tw:shrink-0 tw:snap-start">
                  {image && (
                    <div className="thumbnail-wrap">
                      <div className="thumbnail-under" />
                      <img src={image} loading="lazy" alt="" />
                    </div>
                  )}
                  <h3 className="font-bebas font-size-35 color-green line-height-1 weight-regular">
                    {titre}
                  </h3>
                  <p>{resume}</p>
                  <Link
                    to={vers || '/actualites'}
                    aria-label={(vers ? 'En savoir plus' : 'Découvrir') + ' — ' + titre}
                  >
                    {vers ? 'En savoir plus' : 'DÉCOUVRIR'}
                  </Link>
                </div>
              ))}
            </div>
            <button
              className="carrousel-suivant"
              aria-label="Suivant"
              type="button"
              disabled={fin}
              onClick={() => avancer(1)}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
