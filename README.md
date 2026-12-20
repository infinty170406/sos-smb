# SOS SMB — Site public

Frontend de SOS Santé Mentale et Bien-Être pour Tous. L’association accompagne les jeunes, les familles et les communautés au Cameroun. Le projet utilise React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide et React Router. L’accueil reprend les structures du HTML StrongMinds fourni, adaptées aux contenus et à la charte SOS SMB. Voir [la référence HTML](documentation/REFERENCE_HTML.md).

## Installation locale

Prérequis : Node.js 22.12+ ou 24+, npm.

```bash
git clone -b tedy-dev https://github.com/tedyclivel/sos-smb-dev.git
cd sos-smb-dev
npm ci
cp .env.exemple .env.local
npm run dev
```

Ouvrir l’adresse indiquée par Vite (habituellement http://localhost:5173).

```bash
npm run verifier
```

Cette commande exécute les tests Vitest, le contrôle TypeScript strict et la compilation de production dans dist/. Utiliser npm run preview pour tester cette compilation. Aucun runner ni workflow GitHub Actions n’est nécessaire.

## Organisation

| Dossier          | Responsabilité                                                  |
| ---------------- | --------------------------------------------------------------- |
| src/commun       | Navigation, pied de page, composants et contexte partagé.       |
| src/pages        | Pages institutionnelles, contact, dons et informations légales. |
| src/publications | Catalogue, recherche, galerie, mentions.                        |
| src/contenus     | Traductions, coordonnées et contenus éditoriaux provisoires.    |
| src/services     | Modèles typés et seul point d’entrée des requêtes REST.         |
| src/styles       | Charte graphique et styles responsive.                          |
| public/images    | Logo et visuels optimisés pour le web.                          |
| tests            | Vérifications locales des modèles, recherches et traductions.   |
| documentation    | Contrat d’intégration et suivi du cahier des charges.           |

Le site démarre en français. Le changement de langue est disponible dans l’en-tête. Les variables, fonctions, composants, commentaires et noms internes sont en français sans accents dans les identifiants. Les commits sont rédigés en français après chaque ensemble cohérent de modifications.

## Configuration

Toutes les variables disponibles sont listées dans .env.exemple. Les valeurs VITE_ sont publiques car intégrées au code distribué. N’y placer aucun secret. Ne versionner aucun fichier .env.local.

En l’absence de VITE_API_URL, les articles et ressources de démonstration reprennent les thèmes des documents institutionnels. Le formulaire valide les champs mais n’envoie rien. Les mentions J’aime restent dans l’onglet. Aucun témoignage réel, chiffre d’impact ni événement futur n’a été inventé.

Les coordonnées de don sont affichées seulement après configuration du numéro et du bénéficiaire. Les adresses électroniques issues du cahier des charges et du papier à en-tête sont présentées. L’adresse du développeur est distinguée dans le contact technique, à la demande du porteur du projet. Les liens sociaux restent configurables.

Le logo vient du fichier fourni par l’association. Les deux photographies sont des illustrations générées provisoires. Il faudra les remplacer par des photos authentiques autorisées avant la mise en ligne. Les contenus éditoriaux et légaux doivent être validés par l’association.

## Intégration PHP/MySQL

Lire [le contrat proposé](documentation/API.md). Le site public peut être développé indépendamment de l’administration. Les adaptations au format réel de l’API doivent rester dans la couche services. Les étapes restant à traiter avant la production sont détaillées dans [le suivi du cahier des charges](documentation/SUIVI.md).

La configuration Vercel prévoit la navigation directe vers les routes du frontend. La compilation produit robots.txt, sitemap.xml et une balise noindex au démarrage en démonstration. Renseigner VITE_URL_SITE au moment du déploiement définitif, après validation des contenus et des données de production.
