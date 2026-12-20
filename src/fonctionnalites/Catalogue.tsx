import { Link, useSearchParams } from 'react-router-dom';
import { categories, filtrerPublications, tempsLecture } from '../contenus/pagesPubliques';
import type { Contenus, Article } from '../services/modeles';
import { choisirPhotographie } from '../contenus/photographies';
export function Catalogue({
  type,
  donnees,
}: {
  type: 'actualites' | 'ressources';
  donnees: Contenus;
}) {
  const [params, definirParams] = useSearchParams();
  const recherche = params.get('recherche') || '';
  const categorie = params.get('categorie') || '';
  const liste = donnees[type];
  const choix = [
    ...new Set([...(type === 'ressources' ? categories : []), ...liste.map((p) => p.categorie)]),
  ];
  const resultats: Article[] = filtrerPublications(liste, recherche, categorie);
  const utilisations = new Map<string, number>();
  function changer(cle: string, valeur: string) {
    const suivants = new URLSearchParams(params);
    if (valeur) suivants.set(cle, valeur);
    else suivants.delete(cle);
    definirParams(suivants, { replace: true });
  }
  return (
    <>
      <div className="container container-medium sos-filtres tw:flex tw:flex-wrap">
        <label>
          Rechercher
          <input
            type="search"
            value={recherche}
            placeholder="Votre recherche"
            onChange={(e) => changer('recherche', e.target.value)}
          />
        </label>
        <label>
          Catégorie
          <select value={categorie} onChange={(e) => changer('categorie', e.target.value)}>
            <option value="">Toutes les catégories</option>
            {choix.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <p role="status">
          {resultats.length} résultat{resultats.length === 1 ? '' : 's'}
        </p>
      </div>
      <div className="all-posts archive-all-posts">
        {resultats.map((p, index) => {
          const vers = '/' + type + '/' + p.id;

          const image =
            p.image && !/^\/images\/(?:sos\/|groupe\.webp|ecoute\.webp)/.test(p.image)
              ? p.image
              : choisirPhotographie(p.titre + ' ' + p.categorie, utilisations, index);
          return (
            <article key={p.id} className="post">
              <div className="post-thumbnail">
                <img src={image} loading="lazy" alt="" />
              </div>
              <div className="post-content">
                <h2 className="post-title">
                  <Link to={vers}>{p.titre}</Link>
                </h2>
                <div className="post-excerpt">
                  <p>
                    {p.resume}
                    {type === 'ressources' && ' · ' + tempsLecture(p) + ' min de lecture'}
                  </p>
                </div>
              </div>
              <Link
                className="read-more-button button"
                to={vers}
                aria-label={'Lire la suite — ' + p.titre}
              >
                Lire la suite
              </Link>
            </article>
          );
        })}
      </div>
    </>
  );
}
