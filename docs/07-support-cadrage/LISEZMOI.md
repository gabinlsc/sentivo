# Support de la réunion de cadrage : trame et gabarit (SCRUM-34)

Version 0.1 du 11/12/2026, préparée par Gabin. Support de l'oral de 45 minutes en jeu de rôle du **05/02/2027** (Bloc 1).

## Fichiers

| Fichier | Rôle |
|---|---|
| `sentivo-support-cadrage-trame-v0.1.pptx` | Le gabarit et la trame, à modifier dans PowerPoint |
| `sentivo-support-cadrage-trame-v0.1-apercu.pdf` | Aperçu en lecture seule (sans la diapo masquée) |

## Avant d'ouvrir le fichier

Installer les polices **IBM Plex Sans Condensed**, **IBM Plex Sans** et **IBM Plex Mono** (gratuites, sur Google Fonts ou le site d'IBM). Sans elles, PowerPoint les remplace et la mise en page bouge.

## Ce que contient le gabarit

- Un thème PowerPoint « Sentivo » avec les couleurs de la charte v0.1 : sarcelle `#0B6B6B`, nuit `#0B1620`, ambre `#E3A32B`, sarcelle clair `#3BB3AE`.
- Huit dispositions réutilisables (Accueil > Nouvelle diapositive) : `SENTIVO_COUVERTURE`, `SENTIVO_INTERCALAIRE`, `SENTIVO_CONTENU`, `SENTIVO_DEUX_COLONNES`, `SENTIVO_TITRE_SEUL`, `SENTIVO_VITRINE` (maquettes), `SENTIVO_MESSAGE_SOMBRE`, `SENTIVO_FIN`. Logo, pied de page et numéro de diapo sont posés sur les dispositions.
- Une diapo masquée « Mode d'emploi » en deuxième position, à supprimer avant le dépôt sur César.

## La trame (32 diapos, plan des modalités section 5.1)

| Partie | Porteur (ticket) | Durée | Diapos |
|---|---|---|---|
| 00 Ouverture et objectifs | Marceau (SCRUM-35) | 3 min | couverture, objectifs, ordre du jour |
| 01 Le besoin et nos hypothèses | Marceau (SCRUM-35) | 10 min | rappel du besoin, notre compréhension, 4 zones d'ombre, tableau des hypothèses |
| 02 Parcours, cas d'usage et maquettes | Gabin (SCRUM-36) | 8 min | personas, parcours de Karim, 8 cas d'usage, maquettes mobiles, desktop et back-office |
| 03 Périmètre V1 et V2 | Marceau (SCRUM-35) | 5 min | contenu de la V1, fonctions reportées en V2 |
| 04 Solution technique et sécurité | Teddy (SCRUM-37) | 6 min | schéma d'architecture, technologies, données et sécurité |
| 05 Paiement, hébergement et livraison | Rémi (SCRUM-38) | 4 min | flux Stripe et règles d'abonnement, environnements et CI/CD |
| 06 Organisation, planning et risques | Marceau (SCRUM-35, 31, 32, 33) | 6 min | équipe, planning, dépendances, risques |
| 07 Décisions et suite | Marceau (SCRUM-42) | 3 min | décisions à valider, prochaines étapes |

Le minutage est une proposition à valider par Marceau. Chaque diapo a des notes du présentateur : qui parle, combien de temps, d'où vient le contenu et ce qu'il reste à faire.

## Les étiquettes

- **Ambre « EN ATTENTE CLIENT · Qn »** : le contenu dépend d'une réponse du client ; `Qn` renvoie au document des 90 questions (`docs/02-cadrage-besoin/`). Quand la réponse arrive, corriger le texte puis supprimer l'étiquette.
- **Contour sarcelle « À COMPLÉTER · SCRUM-xx · Prénom »** : partie pré-remplie à partir de nos livrables, à finaliser par la personne et le ticket indiqués.

Avant le dépôt, aucune étiquette ne doit rester, sauf si l'équipe choisit de montrer au client ce qui reste ouvert.
