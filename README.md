# Migration de la capture StrongMinds

Cette première étape utilise React 18, Vite et Tailwind CSS 4. La référence reste conservée dans `reference/StrongMinds_Accueil.html`.

## Démarrage

```bash
npm ci
npm run dev
```

## Vérification

```bash
npm run verifier
npm run preview
```

## Organisation

- `src/entree.jsx` initialise React et charge la capture.
- `src/migration/Capture.jsx` rend les conteneurs et les sections avec React. Le contenu interne des sections conserve provisoirement son HTML de référence.
- `src/styles/tailwind-migration.css` fournit les utilités Tailwind préfixées `tw:`. Preflight est désactivé pour préserver les styles existants.
- `vite.config.mjs` charge les styles de l’en-tête et fournit la capture aux composants.
- `reference/StrongMinds_Accueil.html` conserve le fichier fourni sans modification.

Les scripts de la capture sont initialisés après le rendu React. Le script du carrousel est adapté au chargement asynchrone. La conversion des interactions jQuery et des styles internes vers des composants React et des utilités Tailwind peut se faire section par section.

Les anciennes sources SOS SMB restent présentes dans `src` et `tests`. Elles ne sont pas chargées par cette page.

## Limites

Le fichier contient encore des styles et scripts historiques ainsi que des liens externes. Certaines photos du carrousel et les vidéos peuvent dépendre de services externes. Le paramètre `?offline=1` limite les chargements externes du carrousel.

Les tests vérifient la conservation de la capture et la compilation. Une comparaison visuelle dans un navigateur reste nécessaire pour valider chaque interaction après migration. Vérifier les droits de réutilisation avant publication publique.
