# Maquettes Sentivo pour Figma (charte v0.3)

## Importer
1. Dans Figma, ouvrir un fichier vide, puis glisser-déposer tout le dossier `ecrans/` et `00-charte-graphique-sentivo.svg` sur le canevas (ou Fichier > Importer). Chaque SVG devient un cadre aux bonnes dimensions (360 px de large pour le mobile, 1080 px pour le desktop et le back-office, 762 px pour les e-mails).
2. Les textes sont de vrais calques texte en IBM Plex (Sans, Sans Condensed, Mono), des polices Google disponibles directement dans Figma.

## Écrans
- 01 à 24 (v0.2) : parcours d'achat mobile et desktop, espace client, assistant, dashboard et liste produits du back-office.
- 25 à 32 (v0.3, back-office en anglais) : connexion 2FA, création de produit, modification + confirmation de suppression, contenus de l'accueil, commandes, détail d'une commande, demandes de support, réponses de l'assistant (UC20 à UC26).
- 33 à 37 (v0.3) : mot de passe oublié (demande, lien envoyé, nouveau mot de passe), erreur 404 mobile, erreur 500 desktop.
- 38 à 41 (v0.3) : e-mails transactionnels (confirmation de commande, code de vérification, réinitialisation du mot de passe, rappel de renouvellement).
- 42 (v0.3) : accueil mobile en arabe, mise en page de droite à gauche (RTL).

## Créer les styles
- Option rapide : avec le plugin gratuit « Tokens Studio for Figma », importer `sentivo-tokens.json` pour générer les styles de couleur, de texte, les rayons et les espacements.
- Option manuelle : partir de `00-charte-graphique-sentivo.svg`, sélectionner chaque pastille de couleur et chaque exemple de texte, puis créer un style.

## Limites connues
- Les calques sont groupés comme la page web (groupes nommés d'après les composants), pas encore en auto-layout ni en composants Figma : c'est l'étape suivante, à faire dans Figma.
- Quelques détails CSS ne passent pas en SVG : ombres portées, coches des cases à cocher et puces de liste. Les cases cochées restent remplies en sarcelle.
- Les textes sont positionnés ligne par ligne : si un texte est modifié, il faudra parfois réajuster sa largeur.
- Écran 42 (arabe) : l'arabe utilise IBM Plex Sans Arabic, à activer dans Figma s'il n'apparaît pas. La ponctuation des lignes mélangeant arabe et latin peut être légèrement décalée dans le SVG ; la maquette native (dossier `maquette-native/`, écran M19) est la référence pour le RTL.
