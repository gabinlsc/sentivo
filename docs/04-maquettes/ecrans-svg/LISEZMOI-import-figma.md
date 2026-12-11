# Maquettes Sentivo pour Figma (charte v0.2)

## Importer
1. Dans Figma, ouvrir un fichier vide, puis glisser-déposer tout le dossier `ecrans/` et `00-charte-graphique-sentivo.svg` sur le canevas (ou Fichier > Importer). Chaque SVG devient un cadre aux bonnes dimensions (360 px de large pour le mobile, 1080 px pour le desktop).
2. Les textes sont de vrais calques texte en IBM Plex (Sans, Sans Condensed, Mono), des polices Google disponibles directement dans Figma.

## Créer les styles
- Option rapide : avec le plugin gratuit « Tokens Studio for Figma », importer `sentivo-tokens.json` pour générer les styles de couleur, de texte, les rayons et les espacements.
- Option manuelle : partir de `00-charte-graphique-sentivo.svg`, sélectionner chaque pastille de couleur et chaque exemple de texte, puis créer un style.

## Limites connues
- Les calques sont groupés comme la page web (groupes nommés d'après les composants), pas encore en auto-layout ni en composants Figma : c'est l'étape suivante, à faire dans Figma.
- Quelques détails CSS ne passent pas en SVG : ombres portées, coches des cases à cocher et puces de liste. Les cases cochées restent remplies en sarcelle.
- Les textes sont positionnés ligne par ligne : si un texte est modifié, il faudra parfois réajuster sa largeur.
