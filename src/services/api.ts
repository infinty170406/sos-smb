import type { Article, Contenus, Langue, Message, Temoignage } from './modeles';

import { baseApi, originesImages, imageAutorisee } from './configuration';
const autorisees = originesImages(import.meta.env.VITE_ORIGINES_IMAGES);
export const adresseApi = baseApi(import.meta.env.VITE_API_URL);
export const demonstration = !adresseApi;

async function requete(chemin: string, options: RequestInit = {}) {
  if (demonstration) throw new Error('API non configurée');
  const reponse = await fetch(adresseApi + chemin, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...(options.body && { 'Content-Type': 'application/json' }),
    },
    signal: options.signal ?? AbortSignal.timeout(15000),
    redirect: 'error',
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
  });
  if (!reponse.ok || reponse.headers.get('content-type')?.toLowerCase().includes('text/html'))
    throw new Error('Requête refusée');
  return reponse;
}

function objet(valeur: unknown): valeur is Record<string, unknown> {
  return !!valeur && typeof valeur === 'object' && !Array.isArray(valeur);
}
function texte(v: unknown): v is string {
  return typeof v === 'string';
}
function photo(v: unknown) {
  return v === undefined || (texte(v) && imageAutorisee(v, autorisees));
}
function article(v: unknown): v is Article {
  return (
    objet(v) &&
    texte(v.id) &&
    /^[a-z0-9-]+$/i.test(v.id) &&
    texte(v.titre) &&
    texte(v.categorie) &&
    texte(v.resume) &&
    photo(v.image) &&
    Array.isArray(v.paragraphes) &&
    v.paragraphes.every(texte) &&
    (v.mentions === undefined || (Number.isSafeInteger(v.mentions) && Number(v.mentions) >= 0)) &&
    (v.date === undefined || (texte(v.date) && Number.isFinite(Date.parse(v.date))))
  );
}
function coordonnees(v: unknown) {
  if (v === undefined) return true;
  return (
    objet(v) &&
    Array.isArray(v.telephones) &&
    v.telephones.length > 0 &&
    v.telephones.every(
      (n) => texte(n) && /^6[0-9 ]+$/.test(n) && /^6[0-9]{8}$/.test(n.replaceAll(' ', '')),
    ) &&
    Array.isArray(v.courriels) &&
    v.courriels.length > 0 &&
    v.courriels.every((c) => texte(c) && /^[^\s@<>?&]+@[^\s@<>?&]+\.[a-z]{2,}$/i.test(c)) &&
    texte(v.whatsapp) &&
    /^https:\/\/wa\.me\/2376\d{8}$/.test(v.whatsapp) &&
    texte(v.adresse)
  );
}
export function validerContenus(v: unknown): v is Contenus {
  return (
    objet(v) &&
    Array.isArray(v.actualites) &&
    v.actualites.every(article) &&
    Array.isArray(v.ressources) &&
    v.ressources.every(article) &&
    Array.isArray(v.temoignages) &&
    v.temoignages.every((x) => objet(x) && texte(x.auteur) && texte(x.texte)) &&
    Array.isArray(v.equipe) &&
    v.equipe.every((x) => objet(x) && texte(x.nom) && texte(x.fonction) && photo(x.image)) &&
    Array.isArray(v.galerie) &&
    v.galerie.every((x) => objet(x) && texte(x.image) && photo(x.image) && texte(x.legende)) &&
    coordonnees(v.coordonnees) &&
    objet(v.textes) &&
    Object.values(v.textes).every(texte)
  );
}
export async function chargerContenus(langue: Langue, signal: AbortSignal) {
  const reponse = await requete('/contenus?langue=' + langue, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(15000)]),
  });
  const resultat: unknown = await reponse.json();
  if (!validerContenus(resultat)) throw new Error('Contenus incompatibles');
  return resultat;
}
export async function envoyerMessage(message: Message) {
  if (!message.consentement) throw new Error('Consentement requis');
  await requete('/contact', { method: 'POST', body: JSON.stringify(message) });
}
export async function proposerTemoignage(temoignage: Temoignage & { consentement: boolean }) {
  if (!temoignage.consentement) throw new Error('Consentement requis');
  await requete('/temoignages', { method: 'POST', body: JSON.stringify(temoignage) });
}
export async function modifierMention(id: string, ajouter: boolean) {
  if (!/^[a-z0-9-]+$/i.test(id)) throw new Error('Identifiant invalide');
  await requete('/actualites/' + encodeURIComponent(id) + '/mention', {
    method: ajouter ? 'PUT' : 'DELETE',
  });
}
