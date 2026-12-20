import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Clock, Newspaper } from 'lucide-react';
import { BoutonAide, Page, LienFleche } from '../commun/Elements';
import { utiliserSite } from '../commun/Contexte';
import { filtrer, tempsLecture } from './recherche';
import { Galerie } from './Galerie';
import { Mention } from './Mention';
import type { Article } from '../services/modeles';

type Rubrique = 'actualites' | 'ressources';
function publierMeta(article: Article, langue: string) {
  return article.date
    ? new Date(article.date).toLocaleDateString(langue, {
        dateStyle: 'long',
        timeZone: 'Africa/Douala',
      })
    : article.categorie;
}

function Lecture({
  article,
  rubrique,
  titre,
}: {
  article: Article;
  rubrique: Rubrique;
  titre: string;
}) {
  const { t, langue } = utiliserSite();
  return (
    <Page titre={article.titre} intro={article.resume} surtitre={article.categorie}>
      <article className="espace max-w-3xl mx-auto">
        <div className="flex flex-wrap items-center gap-3 text-sm font-bold">
          <Clock size={17} />
          {tempsLecture(article)} {t('duree')} · {publierMeta(article, langue)}
        </div>
        {article.image && (
          <img src={article.image} alt="" className="max-h-[420px] object-cover w-full" />
        )}
        {article.paragraphes.map((paragraphe, i) => (
          <p key={i}>{paragraphe}</p>
        ))}
        {rubrique === 'actualites' ? <Mention article={article} /> : <BoutonAide />}
        <LienFleche vers={'/' + rubrique}>
          {t('retourRubrique')} · {titre}
        </LienFleche>
      </article>
    </Page>
  );
}

export function Catalogue({ rubrique }: { rubrique: Rubrique }) {
  const { t, langue, contenus, chargement, erreur } = utiliserSite();
  const { id } = useParams();
  const [recherche, saisir] = useState('');
  const [categorie, choisir] = useState('');
  const actualites = rubrique === 'actualites';
  const titre = actualites ? t('actualites') : t('ressources');
  const introduction = actualites ? t('introductionActualites') : t('introductionRessources');
  const articles = contenus[rubrique];
  if (id) {
    const article = articles.find((element) => element.id === id);
    if (article)
      return <Lecture key={article.id} article={article} rubrique={rubrique} titre={titre} />;
    return (
      <Page titre={titre} intro={chargement ? t('chargement') : t('publicationIndisponible')}>
        <LienFleche vers={'/' + rubrique}>{titre}</LienFleche>
      </Page>
    );
  }
  const categories = Array.from(new Set(articles.map((a) => a.categorie)));
  const selection = categories.includes(categorie) ? categorie : '';
  const resultats = filtrer(articles, recherche, selection);
  return (
    <Page titre={titre} intro={contenus.textes[rubrique] || introduction}>
      <div className="flex flex-col sm:flex-row gap-4 sm:items-center mb-9">
        <input
          aria-label={t('rechercher')}
          placeholder={t('aideRecherche')}
          type="search"
          className="recherche max-w-lg"
          value={recherche}
          onChange={(e) => saisir(e.target.value)}
        />
        <select
          aria-label={t('categorie')}
          className="recherche sm:max-w-64"
          value={selection}
          onChange={(e) => choisir(e.target.value)}
        >
          <option value="">{t('toutesCategories')}</option>
          {categories.map((nom) => (
            <option key={nom} value={nom}>
              {nom}
            </option>
          ))}
        </select>
      </div>
      <div role="status" className="text-base font-bold mb-6">
        {chargement
          ? t('chargement')
          : erreur
            ? null
            : resultats.length === 0
              ? t('aucunResultat')
              : t('resultats') + ' (' + resultats.length + ')'}
      </div>
      {!resultats.length && (recherche || selection) && (
        <button
          className="lien"
          onClick={() => {
            saisir('');
            choisir('');
          }}
        >
          {t('effacerFiltres')}
        </button>
      )}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {resultats.map((article) => (
          <article
            key={article.id}
            className="flex flex-col items-start gap-4 border-t pt-6 border-emerald-900/20"
          >
            <Link className="group grid gap-4 w-full" to={'/' + rubrique + '/' + article.id}>
              {actualites &&
                (article.image ? (
                  <img
                    src={article.image}
                    className="w-full aspect-video object-cover rounded-2xl"
                    alt=""
                    loading="lazy"
                  />
                ) : (
                  <div className="grid place-items-center bg-creme rounded-2xl aspect-video text-espoir">
                    <Newspaper size={60} strokeWidth={1.35} />
                  </div>
                ))}
              <span className="flex items-center gap-2 text-sm text-espoir font-extrabold">
                {article.categorie} ·{' '}
                {actualites && article.date
                  ? publierMeta(article, langue)
                  : tempsLecture(article) + t('minutes')}
              </span>
              <h2 className="flex justify-between gap-4 text-2xl group-hover:text-espoir">
                {article.titre}
                <ArrowUpRight className="shrink-0" aria-hidden />
              </h2>
              <p>{article.resume}</p>
            </Link>
            {actualites && <Mention article={article} />}
          </article>
        ))}
      </div>
      {actualites ? (
        <Galerie />
      ) : (
        <aside className="avis flex items-center flex-wrap justify-between gap-5 mt-12">
          <h3>{t('envieParler')}</h3>
          <BoutonAide />
        </aside>
      )}
    </Page>
  );
}
