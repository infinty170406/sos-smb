# SOS SMB

Site public de SOS Santé Mentale et Bien-Être pour Tous, développé avec React 18, TypeScript, Vite et Tailwind CSS 4.

## Démarrage

```bash
npm ci
npm run dev
```

```bash
npm run verifier
npm run preview
```

## Organisation

- `src/entree.tsx` initialise React et la navigation.
- `src/site/` contient l’accueil, les menus, le pied de page et les composants de présentation des pages.
- `src/pages/` regroupe les pages et leurs interactions.
- `src/contenus/` contient les textes, les données et la sélection des photographies.
- `src/services/` contient les échanges avec l’API.
- `src/styles/tailwind.css` configure Tailwind CSS 4. Les styles complémentaires préservent les dispositions et les points de rupture du site.
- `public/` contient les médias locaux.

Le site est rendu par React. Le seul fichier HTML d’entrée est `index.html`, nécessaire au démarrage de Vite. Aucune capture HTML n’est chargée pendant la compilation ou dans le navigateur.

## Pages

Les pages sont accessibles sur `/association`, `/programmes`, `/actualites`, `/ressources`, `/don`, `/contact`, `/mentions-legales` et `/confidentialite`. Les articles disposent de leurs propres adresses.

## API et publication

Copier `.env.exemple` vers `.env.local` et renseigner les variables nécessaires. Sans URL d’API, le site fonctionne en démonstration. Le formulaire prépare un brouillon dans la messagerie de l’utilisateur. Voir `documentation/API.md` pour le contrat et `documentation/PHOTOGRAPHIES.md` pour les sources des photographies.

Avant publication, faire valider les coordonnées, les informations légales, les modalités de don et les droits de réutilisation des médias et des polices.
