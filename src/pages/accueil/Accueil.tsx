import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Presentation } from './Presentation';
import { Accompagnement } from './Accompagnement';
import { Actions } from './Actions';

const Articles = lazy(() => import('./Articles'));
function ArticlesEnBasDePage() {
  const zone = useRef<HTMLDivElement>(null);
  const [afficher, definirAffichage] = useState(false);
  useEffect(() => {
    if (!zone.current) return;
    const observation = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          definirAffichage(true);
          observation.disconnect();
        }
      },
      { rootMargin: '1000px' },
    );
    observation.observe(zone.current);
    return () => observation.disconnect();
  }, []);
  return (
    <div id="decouvrir" ref={zone} className="tw:min-h-[540px]">
      {afficher && (
        <Suspense fallback={<p role="status">Chargement des articles…</p>}>
          <Articles />
        </Suspense>
      )}
    </div>
  );
}
export function Accueil() {
  return (
    <>
      <h1 className="tw:sr-only">SOS SMB — Santé mentale et bien-être pour tous</h1>
      <Presentation />
      <Accompagnement />
      <Actions />
      <ArticlesEnBasDePage />
    </>
  );
}
