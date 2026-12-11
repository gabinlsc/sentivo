# Sentivo · maquette Figma native (v2)

Un seul script construit toute la maquette dans Figma : vrais calques en auto-layout, composants à variantes, styles, prototype animé.

## Lancer
1. Crée un **fichier de design Figma neuf** (le plan gratuit limite à 3 pages, le script les utilise toutes).
2. Ouvre **Scripter**, efface son contenu, colle tout `sentivo-maquette-native-scripter.js`, puis ▶ (1 à 2 minutes).
3. Page **Mobile** ou **Desktop**, bouton ▶ (Présenter), puis choisis un flux.

## Contenu
- **Styles** : 28 couleurs (dont 4 couleurs de données), 14 textes IBM Plex, 4 ombres.
- **Design system** : 25 composants dont boutons, champs, sélecteurs, cartes, tuiles, bloc prix, carrousels, notification, FAQ, moyen de paiement, assistant, en-têtes et pieds de page.
- **Mobile** : 14 écrans et 3 superpositions (menu, filtres, assistant).
  - Flux : « Site mobile », « Tunnel d'achat », « Espace client ».
- **Desktop** : 8 écrans (accueil, recherche, fiche produit, panier, paiement, confirmation, espace client, back-office).
  - Flux : « Site desktop », « Paiement desktop », « Back-office ».

## Interactions
| Élément | Comportement |
|---|---|
| Boutons | Survol puis appui, en Smart Animate |
| Cartes et tuiles | Survol : zoom de l'image, ombre, flèche qui apparaît |
| Liens du menu desktop | Soulignement animé au survol |
| Carrousels | Défilement automatique, points cliquables |
| Bloc prix | Mensuel/Annuel et +/− recalculent le prix |
| Moyen de paiement | Choix exclusif ; la carte et l'IBAN se déplient |
| FAQ | Clic pour déplier ou replier |
| Assistant | Clic sur « EDR ou XDR ? » : il écrit (points animés), puis répond |
| Panier | Notification « Ajouté au panier » qui glisse puis repart |
| Paiement en cours | Pulsation en boucle, puis confirmation animée |
| Bouton assistant flottant | S'ouvre au survol |
| Champs, cases, interrupteurs, puces | Focus et bascules au clic |

`apercus/` contient un rendu de chaque écran, fait hors de Figma pour la vérification.
