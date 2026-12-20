import type { Article } from '../services/modeles';

function normaliser(texte: string) {
  return texte.trim().normalize('NFD').replace(/\p{M}/gu, '').replace(/[’']/g, "'").toLowerCase();
}
export function filtrer(articles: Article[], recherche: string, categorie: string) {
  const motif = normaliser(recherche);
  return articles.filter(
    (article) =>
      (!categorie || article.categorie === categorie) &&
      normaliser([article.titre, article.resume, ...article.paragraphes].join(' ')).includes(motif),
  );
}
export function tempsLecture(article: Article) {
  return Math.max(1, Math.ceil(article.paragraphes.join(' ').trim().split(/\s+/).length / 200));
}
