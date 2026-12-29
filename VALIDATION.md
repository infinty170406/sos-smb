# Validation — version refondue

## Revue mobile du 29 décembre 2026

La compilation de production et le lint passent. La revue visuelle a été effectuée dans Firefox en mode headless, avec les polices et les photographies du projet. Une copie hors ligne utilise un routeur en mémoire pour ouvrir chaque URL sans serveur HTTP.

| Largeur CSS | Hauteur CSS |
| ---: | ---: |
| 320 | 640 |
| 375 | 812 |
| 390 | 844 |
| 402 | 874 |
| 768 | 1024 |
| 1440 | 900 |

Les planches de contrôle comprennent les 11 pages principales, la page 404, les trois articles et les six fiches pratiques. Les vues complémentaires en anglais couvrent le menu ouvert, le panier, les cartes des programmes, le formulaire de contact, la séquence mission et le footer. La revue à 320 px a conduit à raccourcir les introductions du don et de la boutique, à rendre les raccourcis des programmes défilables et à afficher immédiatement le contenu de la page 404.

[Cadrages des pages Actualités et S’informer](validation/cadrages-responsive.webp) · [Interfaces en anglais](validation/interfaces-responsive.webp)

Les captures simulent les dimensions en pixels CSS. Aucun téléphone physique ni service externe de messagerie n’a été utilisé pendant cette revue.

## Vérifications de la version précédente

- npm ci : réussite.
- npm run build : réussite.
- npm run lint (src seulement) : réussite.
- Chromium headless : page d'accueil, à propos, programmes, actualités, article,
  ressources, détail ressource, contact, bénévolat, dons, boutique, mentions
  légales, confidentialité, page 404 ; aucun événement pageerror constaté.
- Accueil : pas de débordement horizontal aux largeurs 320, 375, 390, 768,
  1024, 1440 et 1920 px.
- Accueil : affichage des 22 axes, saisie d'une recherche sans résultat ; OK.
- Menu mobile : ouverture et fermeture par Échap ; OK.
- Bascule FR → EN, titre et attribut lang mis à jour ; OK.
- Respiration : démarrage, pause, reprise disponible, remise à zéro ; OK.
- prefers-reduced-motion : séquence sticky désactivée ; OK.
- Boutique : ajout au panier, conservation après rechargement ; OK.
- Contact : formulaire vide signalé (quatre champs invalides) ; OK.
- Contrôle visuel desktop et mobile de l'accueil, séquence narrative,
  À propos et boutique.

## Non couvert par ces essais

Envoi réel de WhatsApp/e-mail, paiement, backend PHP, test exhaustif
sur tous navigateurs, validation WCAG complète et vérification éditoriale
externe des données institutionnelles. Les plateformes de contact ne sont
pas sollicitées lors des tests.
