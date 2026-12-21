# SOS SMB

Site public de SOS Santé Mentale et Bien-Être pour Tous. Le projet utilise React 18, TypeScript en mode strict, React Router, Tailwind CSS 4 et Vite.

## Démarrage local

Utiliser Node.js 24 et npm. Depuis la racine du dépôt, installer les dépendances verrouillées puis démarrer Vite.

```bash
npm ci
npm run dev
```

Le fichier `index.html` initialise l’application. Les pages sont rendues par React. Les polices, les photos et la vidéo de présentation sont servies localement.

## Vérifications

Installer Chromium une fois puis lancer les contrôles avec les variables de démonstration du dépôt. Le navigateur de test ne doit pas envoyer de données réelles à une API.

```bash
npx playwright install --with-deps chromium
npm run verifier
npm audit
```

| Commande | Vérification |
| --- | --- |
| `npm run lint` | ESLint, TypeScript et règles des hooks React |
| `npm run build` | Typage et compilation de production vers `dist/` |
| `npm test` | Tests unitaires et contrats simulés avec Vitest |
| `npm run couverture` | Couverture des tests Vitest par V8 |
| `npm run parcours` | Scénarios Playwright sur la dernière compilation et contrôles axe-core |
| `npm run preview` | Prévisualisation locale avec les en-têtes de sécurité de Vercel |

Le navigateur de test peut aussi être choisi avec `CHROMIUM_PATH`. La configuration d’intégration continue se trouve dans `.github/workflows/verification.yml`.

## Où intervenir

| Répertoire | Responsabilité |
| --- | --- |
| `src/site/` | En-tête, pied de page, métadonnées, déplacements du focus et ancres |
| `src/pages/` | Accueil, association, programmes, catalogues, articles, contact, don et informations légales |
| `src/composants/` | Bannières, colonnes, grilles et carrousel partagés |
| `src/fonctionnalites/` | Formulaires, consentement, filtres, mentions, FAQ et montants |
| `src/contenus/` | Textes, articles, catalogue de photographies et coordonnées locales |
| `src/services/` | Contrat TypeScript, validation des réponses et accès HTTP |
| `src/styles/` | Thème Tailwind préfixé `tw:`, mise en page et adaptations aux écrans |
| `tests/` et `parcours/` | Tests unitaires et scénarios navigateur |

## Configuration de publication

Copier `.env.exemple` vers `.env.local` uniquement pour personnaliser l’installation. Chaque variable commençant par `VITE_` est publique et intégrée à la compilation. Recompiler après modification.

- Renseigner `VITE_URL_SITE` avec l’origine HTTPS du domaine officiel, sans chemin. Sur Vercel en production, le domaine de production fourni par la plateforme sert de repli. La compilation génère alors `robots.txt` et `sitemap.xml`. Les aperçus Vercel et les compilations sans domaine demandent la désindexation.
- Laisser `VITE_API_URL` vide pour utiliser les contenus locaux et préparer les brouillons dans la messagerie de la personne. La transmission en ligne nécessite le serveur décrit dans [le contrat d’API](documentation/API.md).
- Renseigner `VITE_ORIGINES_IMAGES` avec les seules origines HTTPS autorisées pour les photos du serveur, séparées par des virgules. Par défaut, seules les photos locales sont acceptées.
- Chaque moyen de don requiert le numéro vérifié et le nom du bénéficiaire. Sans cette paire, le site invite à contacter l’association. Le site ne traite aucun paiement.

Consulter [les vérifications de mise en ligne](documentation/SUIVI.md) et [les sources des photographies](documentation/PHOTOGRAPHIES.md).
