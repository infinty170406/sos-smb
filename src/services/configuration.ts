function urlSecurisee(valeur: string) {
  if (!/^https:\/\/[^/]/i.test(valeur) || /[\s\\?#]/.test(valeur))
    throw new Error('Adresse HTTPS invalide');
  const url = new URL(valeur);
  if (url.username || url.password)
    throw new Error('Les identifiants sont interdits dans les URL publiques');
  return url;
}
export function origine(valeur = '') {
  const adresse = valeur.trim();
  if (!adresse) return '';
  const url = urlSecurisee(adresse);
  if (url.pathname !== '/') throw new Error('Origine attendue sans chemin');
  return url.origin;
}
export function baseApi(valeur = '') {
  const adresse = valeur.trim();
  if (!adresse) return '';
  if (/^\/(?!\/)[a-z0-9_-]+(?:\/[a-z0-9_-]+)*\/?$/i.test(adresse))
    return adresse.replace(/\/$/, '');
  return urlSecurisee(adresse).href.replace(/\/+$/, '');
}
export function originesImages(valeur = '') {
  return [...new Set(valeur.split(',').map(origine).filter(Boolean))];
}
export function imageAutorisee(valeur: string, origines: readonly string[]) {
  if (/[\s\\\u0000-\u001f]/.test(valeur)) return false;
  if (/^\/(?!\/)/.test(valeur)) return true;
  try {
    return origines.includes(urlSecurisee(valeur.split('?')[0]).origin);
  } catch {
    return false;
  }
}
