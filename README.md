# SOS SMB — La lumière qui reste

Refonte du site public de SOS Santé Mentale et Bien-Être pour Tous.
React 19 · Vite · Tailwind CSS 4 · React Router · Lucide · Axios.

## Installation et lancement

Node.js 22.12+ ou 24 recommandé.

```bash
npm ci
npm run dev
```

Ouvrir l'adresse affichée par Vite (habituellement http://localhost:5173).

```bash
npm run lint
npm run build
npm run preview
```

Le dossier `dist/` inclus contient également le build de production. Sur un hébergement
statique, configurer le fallback SPA vers `index.html`. Les fichiers Docker,
Nginx et Railway d'origine sont conservés.

## Direction artistique

- Base : crème #F9FBE7 ; vert Espoir #2E7D32 et verts profonds ; accents Bleu Sérénité #0288D1 et Violet Dignité #7B1FA2.
- Répartition 60/30/10 comme guide éditorial, et non quota de pixels.
- Tokens Fibonacci : 3, 5, 8, 13, 21, 34, 55, 89, 144, 233 px, adaptés par clamp() aux tailles d'écran.
- Fraunces (titres) et Manrope (textes, police locale fournie).
- Photographies et ressources visuelles réutilisées depuis l'archive d'origine.
- Accueil en chapitres : rencontre, accompagnement, actions, confiance et engagement.
- Séquence sticky avec changement de photographie au défilement, en CSS et React natifs ; pas de blocage du scroll, alternative verticale sur mobile ou mouvement réduit.
- Nouvelle navigation et nouveaux héros éditoriaux communs ; toutes les pages métier héritent des tokens et des styles globaux.
- Le splash vidéo d'origine est conservé mais désactivé : voir `src/App.jsx` pour le réactiver.

## Structure

- `src/styles/premium.css` : grille, typographie, tokens, composants globaux.
- `src/styles/editorial.css` : accueil narratif et responsive.
- `src/pages/HomePage.jsx` : accueil, recherche des axes, ressources, boutique, respiration.
- `src/components/ui/PageHero.jsx` : composition éditoriale partagée.
- `src/components/ui/BreathingWidget.jsx` : timer et contrôles.
- `src/i18n/` et `src/data/siteContent.js` : données d'origine et traductions.
- `src/services/api.js` : points de raccordement backend existants.

## Routes préservées

Accueil `/`, à propos `/qui-sommes-nous`, programmes `/programmes`,
actualités `/actualites`, article `/article/:slug`, ressources `/s-informer`,
détail ressource `/s-informer/:slug`, contact `/contact`,
bénévolat `/benevolat`, dons `/faire-un-don`, boutique `/boutique`,
mentions légales `/mentions-legales`, confidentialité `/confidentialite`,
et 404.

## Limites et raccordement

Aucun backend, paiement ou envoi automatique de formulaires n'a été activé.
Les formulaires préparent des messages WhatsApp ou e-mail, avec validation et
consentement. Le panier persiste dans le navigateur et prépare une commande ;
le don reste un parcours de contact. Aucun numéro, témoignage ou chiffre
institutionnel n'est ajouté. Les illustrations photographiques d'origine ne
sont pas présentées comme des témoignages de bénéficiaires vérifiés.

Le code d'origine des pages métier est préservé ; la refonte spécifique complète
concerne l'accueil, les composants globaux, les héros des pages et le minuteur.
Un audit WCAG complet et les essais de production du backend restent à réaliser.

Voir `VALIDATION.md` pour le relevé des vérifications effectuées.
