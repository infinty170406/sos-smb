# SOS SMB — site public

Le site utilise React 18, TypeScript, Vite et Tailwind CSS 4. La composition de l’accueil et les structures des pages intérieures proviennent des références StrongMinds conservées dans `reference/`.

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

La commande de vérification compile TypeScript, construit le site et exécute les tests.

## Pages intérieures

Les routes disponibles sont `/association`, `/programmes`, `/actualites`, `/ressources`, `/don`, `/contact`, `/mentions-legales` et `/confidentialite`. Les articles disposent de routes individuelles.

- `src/pages/InterfacesPubliques.tsx` organise les pages et leurs sections.
- `src/pages/ComposantsInterfaces.tsx` contient les formulaires et les interactions.
- `src/contenus/textesInterfaces.ts` associe les textes SOS SMB aux sections de référence.
- `src/migration/ModeleReference.tsx` rend les structures HTML de référence avec React.
- `src/contenus/modelesReference.json` contient les structures et les styles intégrés extraits des références locales.

Les structures sont régénérables avec Python 3 et lxml en exécutant `python scripts/preparer-modeles-reference.py`. Les fichiers générés sont inclus dans le dépôt et Python n’est pas nécessaire pour compiler le site.

## Présentation et médias

Les styles d’origine des sections sont conservés pour préserver leurs dispositions et points de rupture. Les bleus sont adaptés à la palette verte SOS SMB par `src/contenus/couleursInterface.js`. Les utilités Tailwind utilisent le préfixe `tw:` et Preflight est désactivé afin de préserver les styles existants.

Les illustrations SOS SMB existantes sont stockées dans `public/images/sos`. Elles sont illustratives et ne représentent pas des bénéficiaires ou des activités réelles. Les photographies peuvent être remplacées par des médias autorisés.

## Interactions

En mode démonstration, le formulaire de contact prépare un brouillon dans la messagerie de l’utilisateur. Pour activer les envois au serveur, renseigner la configuration décrite dans `.env.exemple`. Le don par Mobile Money demande de vérifier les coordonnées auprès de l’association avant tout transfert.

Une comparaison visuelle sur ordinateur, tablette et téléphone reste nécessaire pour valider la fidélité à chaque référence et les interactions. Vérifier les droits de réutilisation des éléments de référence avant publication publique.
