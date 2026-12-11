# Sentivo · maquette Figma native (v3, charte v0.3)

Un seul script construit toute la maquette dans Figma : vrais calques en auto-layout, composants à variantes, styles, prototype animé.

## Lancer
1. Crée un **fichier de design Figma neuf** (le plan gratuit limite à 3 pages, le script les utilise toutes).
2. Ouvre **Scripter**, efface son contenu, colle tout `sentivo-maquette-native-scripter.js`, puis ▶ (1 à 2 minutes).
3. Page **Mobile** ou **Desktop**, bouton ▶ (Présenter), puis choisis un flux.

## Contenu
- **Styles** : 28 couleurs (dont 4 couleurs de données), 14 textes IBM Plex, 4 ombres.
- **Design system** : 28 composants dont boutons, champs, sélecteurs, alertes (info, attention, erreur), cartes, tuiles, bloc prix, carrousels, notification, FAQ, moyen de paiement, assistant, en-têtes et pieds de page, et pour le back-office : entrée du menu latéral (survol, active), option en carte, étiquette.
- **Mobile** : 19 écrans et 3 superpositions (menu, filtres, assistant).
  - M01 à M14 : site, tunnel d'achat, connexion, espace client, contact.
  - M15 à M17 : mot de passe oublié (demande, lien envoyé, nouveau mot de passe), relié au lien « Mot de passe oublié ? » de M12.
  - M18 : erreur 404. M19 : accueil en arabe, construit de droite à gauche (police IBM Plex Sans Arabic, sinon Noto Sans Arabic).
  - Flux : « Site mobile », « Tunnel d'achat », « Espace client », « Mot de passe oublié », « Erreur 404 », « Version arabe (RTL) ».
- **Desktop** : 18 écrans, 1 superposition et 4 e-mails, rangés sur trois lignes.
  - Ligne 1, site : D01 à D07 (accueil, recherche, fiche produit, panier, paiement, confirmation, espace client).
  - Ligne 2, back-office en anglais : D09 connexion 2FA, D08 dashboard, D10 produits, D11 nouveau produit, D12 modification, D13 contenus de l'accueil, D14 commandes, D15 détail d'une commande, D16 messages, D17 réponses de l'assistant.
  - Ligne 3 : D12b confirmation de suppression (superposition), D18 erreur 500, E01 à E04 e-mails (confirmation de commande, code, réinitialisation, renouvellement).
  - Flux : « Site desktop », « Paiement desktop », « Back-office » (part de la connexion), « Erreur 500 ».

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
| Menu du back-office | Survol, entrée active ; chaque entrée mène à son écran |
| Produits (back-office) | « New product » ouvre le formulaire ; la ligne EDR Mobile ouvre sa modification ; « Delete… » ouvre la confirmation |
| Commandes | La ligne SNT-2026-01482 ouvre le détail ; le fil d'Ariane ramène à la liste |
| Options en carte | Clic pour sélectionner |

`apercus/` contient un rendu de chaque écran, fait hors de Figma pour la vérification, et trois vues d'ensemble : `00-vue-backoffice.png`, `00-vue-mobile-v03.png`, `00-vue-erreurs-emails.png`.

## Vérification
Le script est exécuté dans un simulateur strict de l'API Figma (polices non chargées, auto-layout, variantes, liens de prototype vers des cadres de premier niveau…) avant d'être livré : aucune erreur, 357 interactions de prototype. Le simulateur ne remplace pas Figma : en cas de message dans la console Scripter, il suffit de le copier ici.

`source-sans-images.js` est le même script sans les images encodées, plus lisible pour le relire ou le modifier.
