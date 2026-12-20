import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Fenetre } from '../commun/Elements';
import { utiliserSite } from '../commun/Contexte';

export function Galerie() {
  const {
    t,
    contenus: { galerie },
  } = utiliserSite();
  const [position, afficher] = useState<number | null>(null);
  if (!galerie.length) return null;
  const photo = position !== null ? galerie[position] : null;
  return (
    <section className="mt-16">
      <h2>{t('Galerie photos', 'Photo gallery')}</h2>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 mt-7">
        {galerie.map((element, i) => (
          <button key={i} onClick={() => afficher(i)}>
            <img
              className="w-full object-cover aspect-[3/2] rounded-2xl"
              src={element.image}
              loading="lazy"
              alt={element.legende}
            />
          </button>
        ))}
      </div>
      {photo && position !== null && (
        <Fenetre titre={t('Galerie photos', 'Photo gallery')} fermer={() => afficher(null)}>
          <img
            src={photo.image}
            className="max-h-[52vh] w-full object-contain"
            alt={photo.legende}
          />
          <p className="py-3 text-base">{photo.legende}</p>
          <div className="flex justify-between items-center">
            <button
              className="fermer"
              aria-label={t('Photo précédente', 'Previous photo')}
              onClick={() => afficher((position + galerie.length - 1) % galerie.length)}
            >
              <ArrowLeft />
            </button>
            <span aria-live="polite">
              {position + 1} / {galerie.length}
            </span>
            <button
              aria-label={t('Photo suivante', 'Next photo')}
              className="fermer"
              onClick={() => afficher((position + 1) % galerie.length)}
            >
              <ArrowRight />
            </button>
          </div>
        </Fenetre>
      )}
    </section>
  );
}
