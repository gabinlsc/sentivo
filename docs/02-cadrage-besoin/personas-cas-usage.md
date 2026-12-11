# Sentivo — Personas et cas d'usage (SCRUM-15)

11/12/2026 · Gabin (front / UX)

## Objet et périmètre

La plateforme Sentivo sert quatre profils : deux acheteurs principaux (le DSI de PME et le dirigeant de TPE), un acheteur secondaire (le responsable sécurité d'une ETI étrangère) et l'équipe interne qui pilote le back-office. Le particulier n'est pas une cible : le cahier des charges parle de vente « aux entreprises » (p. 3) et notre question Q1 propose de l'exclure.

Ce document est le livrable du ticket SCRUM-15 (échéance le 18/12/2026). Il sert à trois choses : justifier les choix de maquette devant le jury, prioriser le futur backlog (user stories après l'oral du 05/02/2027) et donner à toute l'équipe la même image des utilisateurs.

**Sources utilisées**

- Cahier des charges Sentivo v1.0 (sujet B3, 25 pages), en particulier l'introduction p. 3, les parcours p. 5 à 19, le back-office p. 19-20 et le backlog p. 20-23.
- Nos 90 questions de cadrage et les propositions qu'elles portent (compte obligatoire, Stripe, statut de service, PWA en V1, FAQ guidée, FR + EN, prix HT, renouvellement automatique, 2FA TOTP).
- Les maquettes Figma : 14 écrans mobiles et 3 superpositions (M01 à M22), 8 écrans desktop (D01 à D08).
- L'architecture v0.2 (Angular, ASP.NET Core, YARP, Docker Compose, Stripe).

**Règle du MVP.** Chaque cas d'usage porte une priorité : **V1** (dans le MVP livré en juin 2027), **V1 simplifié** (dans le MVP, mais réduit par rapport au cahier des charges) ou **V2** (reporté et argumenté). Les personas sont des hypothèses : le client ne nous a pas encore répondu, et ils seront ajustés après la réunion de cadrage.

## Personas

Quatre personas couvrent les trois interfaces du cahier des charges : le site mobile-first, l'espace client et le back-office. Karim est la cible principale : c'est pour lui que les maquettes mobiles ont été pensées en premier.

|  | Karim | Sophie | Lena | Thomas |
| --- | --- | --- | --- | --- |
| Rôle | DSI d'une PME | Dirigeante d'une TPE | Responsable sécurité d'une ETI | Responsable e-commerce chez Sentivo |
| Type | Acheteur principal | Acheteuse principale | Acheteuse secondaire | Utilisateur interne |
| Interface | Mobile et desktop | Mobile | Desktop, en anglais | Back-office desktop |
| Niveau technique | Élevé | Faible | Expert | Moyen |
| Achat type | EDR pour 80 postes, annuel | EDR pour 12 postes, mensuel | Essai XDR, puis 400 licences | Aucun, il gère le catalogue |

### Persona 1 : Karim, DSI de PME (acheteur principal)

**Profil.** 41 ans, DSI d'une PME industrielle de 120 salariés à Nantes (80 postes, 2 sites). Il est seul à l'informatique avec un alternant. Il a vu passer une attaque par rançongiciel chez un fournisseur et sa direction lui a demandé de « sécuriser les postes avant l'été ».

**Contexte d'usage.** Il découvre Sentivo sur LinkedIn depuis son téléphone, entre deux réunions. Il compare sur mobile, puis finalise souvent l'achat au bureau, sur desktop. Il veut pouvoir acheter seul, sans rendez-vous commercial, avec un budget validé de 8 000 € HT par an.

**Objectifs.**

- Comprendre en deux minutes la différence entre EDR et XDR et choisir la bonne offre.
- Connaître le prix exact pour 80 postes, HT, en mensuel et en annuel.
- Payer par carte ou prélèvement SEPA et recevoir une facture conforme pour la comptabilité.
- Ajouter des licences plus tard sans recommencer une commande.

**Frustrations.**

- Les sites de sécurité qui affichent « Contactez-nous » au lieu d'un prix.
- Les tunnels d'achat qui obligent à quitter la page pour valider un e-mail.
- Les fiches produit pleines de jargon marketing, sans caractéristiques techniques comparables.

**Ce que ça implique pour nous.** Prix d'appel « à partir de X € HT / poste / mois » dès les listes (Q15), filtres par caractéristiques techniques (M21), sélecteur mensuel/annuel et quantité sur la fiche produit (M03, D03), vérification de l'e-mail par code dans le checkout (M07, Q39), gestion des licences dans « Mes abonnements » (M13).

### Persona 2 : Sophie, dirigeante de TPE (acheteuse principale)

**Profil.** 52 ans, gérante d'un cabinet d'expertise comptable de 12 personnes à Lyon. Pas de service informatique : un prestataire passe une fois par mois. Son assureur cyber lui demande désormais une protection des postes pour renouveler le contrat.

**Contexte d'usage.** Elle navigue presque uniquement sur son téléphone, souvent le soir. Elle ne connaît pas les sigles SOC, EDR ou XDR. Elle a besoin d'être rassurée avant de payer et elle lit les avis, les certifications et les mentions légales.

**Objectifs.**

- Savoir quel produit répond à l'exigence de son assureur, sans devenir experte.
- Payer un petit montant mensuel, sans engagement long.
- Retrouver ses factures facilement chaque mois pour sa propre comptabilité.
- Poser une question et obtenir une réponse rapide, sans appeler.

**Frustrations.**

- Le vocabulaire technique qu'on ne lui explique pas.
- Les formulaires longs sur mobile, les champs mal adaptés au clavier du téléphone.
- La peur de se tromper d'offre et de payer pour rien.

**Ce que ça implique pour nous.** Descriptions de catégories en langage simple sur l'accueil et la page catégorie (M01, M02), assistant FAQ guidé avec la question « EDR ou XDR ? » (M22, Q54), checkout court en étapes avec claviers adaptés (M06 à M09), historique des commandes avec téléchargement PDF des factures (M13), accessibilité WCAG AA et tailles de texte confortables.

### Persona 3 : Lena, responsable sécurité d'une ETI internationale (acheteuse secondaire)

**Profil.** 36 ans, responsable sécurité (RSSI) d'une ETI de logistique de 900 salariés basée à Hambourg. Équipe de 4 personnes. Elle travaille en anglais et compare plusieurs éditeurs avant de recommander une solution à sa direction.

**Contexte d'usage.** Elle évalue d'abord avec un essai gratuit sur un périmètre réduit, sur desktop. Si l'essai convainc, l'achat de 400 licences XDR passe par sa direction financière. Au-delà d'un certain seuil, elle préfèrera un devis avec un commercial.

**Objectifs.**

- Lancer un essai XDR sans parler à un commercial.
- Comparer les caractéristiques techniques (intégrations SIEM, SLA, support 24/7).
- Saisir le numéro de TVA intracommunautaire pour une facturation sans TVA française.
- Sécuriser le compte de son entreprise avec la double authentification.

**Frustrations.**

- Un site disponible seulement en français.
- Une sécurité du compte client plus faible que celle des produits vendus.
- Ne pas savoir comment le service s'active après le paiement.

**Ce que ça implique pour nous.** Site en FR et EN dès la V1 (Q73), recherche desktop avec facettes techniques (D02), CTA « Essayer maintenant » sur la fiche produit (Q22), champs société au checkout (raison sociale, SIREN ou TVA, Q33), 2FA TOTP facultative pour les clients (Q40), page de confirmation qui explique l'activation (M11, D06, Q38).

### Persona 4 : Thomas, responsable e-commerce chez Sentivo (utilisateur interne)

**Profil.** 33 ans, chargé du site chez Sentivo depuis le lancement de la vente en ligne. Il vient du marketing produit et a un bon niveau sur les outils web, sans être développeur. Il travaille avec un collègue du support qui traite les messages des clients.

**Contexte d'usage.** Il passe une à deux heures par jour dans le back-office, sur desktop. Le lundi, il présente les ventes de la semaine à la direction commerciale. Il met à jour l'accueil à chaque campagne et passe un service en maintenance quand l'équipe technique le lui demande.

**Objectifs.**

- Créer ou modifier une offre (prix, description, caractéristiques, statut) sans passer par un développeur.
- Changer le carrousel, le texte fixe et les « Top produits » de l'accueil en quelques minutes.
- Voir d'un coup d'œil les ventes par jour et par catégorie, et le panier moyen.
- Traiter les demandes transmises par l'assistant et le formulaire de contact.

**Frustrations.**

- Les back-offices où une erreur de clic supprime des données sans confirmation.
- Les tableaux qu'on ne peut ni trier ni filtrer.
- Devoir se reconnecter plusieurs fois par jour avec une 2FA par SMS peu fiable.

**Ce que ça implique pour nous.** Tableau des produits triable, avec sélection multiple et confirmation de suppression (D08, maquette 24), tableau de bord des ventes avec les trois graphiques du cahier (D08), gestion des contenus de l'accueil, liste des demandes de contact, 2FA TOTP ou clé de sécurité (Q65).

### Hors cible

- **Le particulier.** Le cahier des charges vise les entreprises ; un particulier peut naviguer, mais le site ne lui est pas conçu (pas de prix TTC, pas de paiement en plusieurs fois).
- **Le grand compte** (plus de 1 000 postes). Il continue de passer par l'équipe commerciale et des devis (Q2). Le site lui propose seulement un lien « Demander un devis ».

## Catalogue des cas d'usage et priorisation MVP

Le MVP retient 23 cas d'usage sur 27 : 11 en V1 tels que le cahier les décrit, 12 en V1 simplifié, et 4 reportés en V2. Les simplifications suivent les propositions de nos questions au client ; sans réponse de sa part, nous avançons sur ces propositions.

Acteurs : **V** = visiteur non connecté, **C** = client connecté (Karim, Sophie, Lena), **A** = administrateur Sentivo (Thomas). Systèmes externes : Stripe (paiement, abonnements, cartes) et le service d'envoi d'e-mails.

### Site et espace client

| ID | Cas d'usage | Acteur | Personas | Priorité | Simplification ou raison du report | Écrans |
| --- | --- | --- | --- | --- | --- | --- |
| UC01 | Découvrir les offres depuis l'accueil | V, C | Tous | V1 | Carrousel avec bouton pause (WCAG, Q12) | M01, D01 |
| UC02 | Parcourir une catégorie | V, C | Karim, Sophie | V1 | Statut de service au lieu du stock (Q14) | M02 |
| UC03 | Rechercher et filtrer un service | V, C | Karim, Lena | V1 simplifié | Ordre exact, commence par, contient, puis fautes (Q25) ; 100 ms côté serveur (Q26) | M04, M21, D02 |
| UC04 | Consulter une fiche produit et configurer l'offre | V, C | Tous | V1 | Prix HT, mensuel ou annuel, quantité | M03, D03 |
| UC05 | Gérer son panier | V, C | Tous | V1 | Panier invité conservé 30 jours puis fusionné (Q29) | M05, D04 |
| UC06 | Créer un compte | V | Tous | V1 simplifié | Code à 6 chiffres dans le tunnel au lieu du lien e-mail (Q39) | M06, M07 |
| UC07 | Se connecter et récupérer son mot de passe | V | Tous | V1 | Message d'erreur unique (Q42) | M12 |
| UC08 | Commander et payer | C | Tous | V1 simplifié | Compte obligatoire (Q32), carte saisie chez Stripe, aucun CVV stocké (Q36) | M06 à M11, D05, D06 |
| UC09 | Démarrer un essai gratuit | C | Lena | V1 simplifié | Une durée unique, règles en attente du client (Q22) | M03 |
| UC10 | Gérer ses abonnements | C | Karim, Lena | V1 | Renouvellement automatique désactivable (Q44), montée immédiate au prorata (Q45) | M13, D07 |
| UC11 | Consulter ses commandes et télécharger ses factures | C | Sophie, Karim | V1 simplifié | Liste par année et filtre par année, sans barre de recherche (Q49) | M13, D07 |
| UC12 | Gérer son profil, ses adresses et ses moyens de paiement | C | Tous | V1 simplifié | Adresse de facturation seule (Q34), cartes conservées par Stripe | D07 |
| UC13 | Obtenir de l'aide auprès de l'assistant | V, C | Sophie | V1 simplifié | FAQ guidée et non IA générative (Q54) | M22 |
| UC14 | Envoyer un message au support | V, C | Sophie, Lena | V1 | Formulaire de contact simple | M14 |
| UC15 | Changer de langue | V, C | Lena | V1 simplifié | FR et EN, architecture prête pour l'arabe et l'hébreu (Q73) | M20 |
| UC16 | Installer le site sur son téléphone | V, C | Karim, Sophie | V1 simplifié | PWA installable au lieu d'une app native (Q67) | Toutes les M |
| UC17 | Activer la double authentification sur son compte client | C | Lena | V2 | Réutilise la brique 2FA du back-office une fois stable (Q40) | Aucun |
| UC18 | Utiliser l'application native iOS ou Android | C | Karim | V2 | Usages propres à définir avec le client (Q69 à Q72) | Aucun |

### Back-office

| ID | Cas d'usage | Acteur | Personas | Priorité | Simplification ou raison du report | Écrans |
| --- | --- | --- | --- | --- | --- | --- |
| UC20 | Se connecter au back-office avec la 2FA | A | Thomas | V1 | TOTP ou clé de sécurité, pas de SMS (Q65) | Aucun |
| UC21 | Gérer le catalogue (produits, catégories, statut) | A | Thomas | V1 | Liste triable, sélection multiple, confirmation de suppression | D08, maquette 24 |
| UC22 | Gérer les contenus de l'accueil | A | Thomas | V1 | Carrousel, texte fixe, ordre des catégories, Top produits | Aucun |
| UC23 | Suivre les ventes sur le tableau de bord | A | Thomas | V1 | Les 3 graphiques du cahier, montants HT (Q62) | D08, maquette 23 |
| UC24 | Consulter les commandes et les abonnements des clients | A | Thomas | V1 simplifié | Consultation et renvoi de facture ; remboursement dans Stripe (Q60) | Aucun |
| UC25 | Traiter les demandes de support | A | Thomas | V1 simplifié | Demande créée dans le back-office, réponse par e-mail, pas de chat en direct (Q55) | Aucun |
| UC26 | Gérer les questions et réponses de l'assistant | A | Thomas | V1 simplifié | Liste de questions et réponses éditables | Aucun |
| UC27 | Gérer les comptes administrateurs et leurs rôles | A | Thomas | V2 | Un seul rôle administrateur en V1 (Q58) | Aucun |
| UC28 | Créer des codes promo | A | Thomas | V2 | Hors MVP (Q30, ticket 55) | Aucun |

Les écrans marqués « Aucun » n'ont pas encore de maquette : c'est la prochaine série à dessiner pour le back-office (contenus de l'accueil, commandes, demandes de support, FAQ).

## Cas d'usage détaillés

Sept cas d'usage sont détaillés ci-dessous : ce sont ceux qui portent le chiffre d'affaires (UC04, UC08, UC10), ceux où nous nous écartons le plus du cahier des charges (UC03, UC13) et les deux cœurs du back-office (UC21, UC23). Les autres suivent le même modèle et seront détaillés en user stories après l'oral du 05/02/2027.

### UC03 : Rechercher et filtrer un service

- **Acteur :** visiteur ou client (Karim, Lena).
- **Déclencheur :** l'utilisateur touche la loupe de l'en-tête ou tape dans la barre de recherche.
- **Préconditions :** aucune, la recherche est publique.
- **Scénario nominal :**
  1. L'utilisateur saisit « edr ». Les suggestions apparaissent dès la 2e lettre.
  2. Il valide. La page de résultats affiche les services classés par pertinence : correspondance exacte, puis « commence par », puis « contient », puis tolérance d'une faute de frappe.
  3. Il ouvre les filtres (M21) : catégorie, prix mensuel par poste (minimum et maximum), caractéristiques techniques, « Uniquement disponibles ».
  4. Il trie par prix croissant. Le nombre de résultats se met à jour à chaque filtre.
  5. Il touche un résultat et arrive sur la fiche produit (UC04).
- **Alternatives :**
  - Aucun résultat : le site propose de retirer un filtre et affiche les catégories.
  - Un service passe en maintenance dans le back-office : il descend en fin de liste immédiatement, avec la mention « En maintenance ».
- **Règles :** réponse du serveur en moins de 100 ms pour 95 % des requêtes ; filtres et tris calculés à partir des propriétés définies dans le back-office ; recherche dans la langue choisie.
- **Écrans :** M04, M21, D02.

### UC04 : Consulter une fiche produit et configurer l'offre

- **Acteur :** visiteur ou client (tous les acheteurs).
- **Déclencheur :** clic sur une carte produit (accueil, catégorie, recherche, services similaires).
- **Scénario nominal :**
  1. La fiche affiche le carrousel d'illustrations, le nom, la description, les caractéristiques techniques et le statut « Disponible immédiatement ».
  2. L'utilisateur choisit la facturation mensuelle ou annuelle et le nombre de postes. Le prix HT se recalcule à chaque changement.
  3. Il touche « S'abonner maintenant ». Une notification « Ajouté au panier » confirme l'ajout et le point du panier s'allume dans l'en-tête.
- **Alternatives :**
  - Service en maintenance : le bouton devient « Service indisponible » et reste désactivé.
  - Service avec essai : un second bouton « Essayer maintenant » mène à UC09.
  - Moins de 6 services similaires dans la catégorie : la liste est complétée par d'autres catégories (Q21).
- **Écrans :** M03, D03.

### UC08 : Commander et payer

- **Acteur principal :** client (Karim, Sophie, Lena). **Acteurs secondaires :** Stripe, service d'e-mails.
- **Préconditions :** le panier contient au moins un service disponible.
- **Scénario nominal :**
  1. Depuis le panier, l'utilisateur touche « Passer à la caisse ».
  2. **Compte.** S'il n'est pas connecté, il se connecte ou crée son compte en trois champs (nom, e-mail, mot de passe), sans quitter le tunnel (M06).
  3. **Code.** Il saisit le code à 6 chiffres reçu par e-mail (M07). Le compte est confirmé.
  4. **Facturation.** Il choisit une adresse enregistrée ou en saisit une, avec la raison sociale et le SIREN ou le numéro de TVA intracommunautaire (M08). Le téléphone est facultatif.
  5. **Paiement.** Il choisit une carte enregistrée ou saisit une carte dans le module sécurisé de Stripe, ou choisit le prélèvement SEPA (M09). Le site ne voit jamais le numéro complet ni le CVV.
  6. **Récapitulatif.** Il relit les services, la durée, les montants HT, la TVA et le total TTC, puis touche « Confirmer l'achat ».
  7. Stripe traite le paiement, avec l'authentification forte de la banque si nécessaire (M10).
  8. La page de confirmation affiche le numéro de commande, la facture et les étapes d'activation du service (M11, D06). Un e-mail de confirmation part avec la facture PDF.
- **Alternatives :**
  - Paiement refusé : retour à l'étape paiement avec le motif, le panier est conservé.
  - Code non reçu : bouton « Renvoyer le code » après 60 secondes.
  - Un service devient indisponible pendant le tunnel : alerte, retour au panier pour le retirer.
- **Règles :** compte obligatoire, aucune donnée de carte stockée chez Sentivo (PCI-DSS), prix HT et TVA selon le pays et le numéro de TVA.
- **Écrans :** M05, M06, M07, M08, M09, M10, M11, D04, D05, D06.

### UC10 : Gérer ses abonnements

- **Acteur :** client connecté (Karim, Lena). **Acteur secondaire :** Stripe.
- **Scénario nominal (ajouter des licences) :**
  1. Karim ouvre « Mes abonnements » depuis le menu (M13). Il voit chaque abonnement avec son statut, sa prochaine échéance et son nombre de postes.
  2. Il touche « Modifier » sur Sentivo EDR et passe de 80 à 95 postes.
  3. Le site affiche le montant au prorata jusqu'à la prochaine échéance. Il confirme.
  4. Stripe débite le prorata ; une facture est générée et visible dans l'historique (UC11).
- **Autres scénarios :**
  - Passer à une offre supérieure : effet immédiat, facturé au prorata.
  - Réduire les postes ou passer à une offre inférieure : effet à la prochaine échéance.
  - Désactiver le renouvellement automatique : l'abonnement reste actif jusqu'à la fin de la période.
  - Résilier : confirmation, e-mail récapitulatif, fin à l'échéance.
- **Alternatives :** échec du prélèvement au renouvellement : 3 nouvelles tentatives sur 14 jours avec un e-mail à chaque échec, puis suspension (Q47).
- **Écrans :** M13, D07.

### UC13 : Obtenir de l'aide auprès de l'assistant

- **Acteur :** visiteur ou client (Sophie). **Acteur secondaire :** administrateur, qui reçoit les demandes transférées.
- **Scénario nominal :**
  1. Sophie touche le bouton flottant de l'assistant, présent sur toutes les pages.
  2. L'assistant propose des questions fréquentes : « EDR ou XDR ? », « Comment modifier mon abonnement ? », « Quels moyens de paiement ? ».
  3. Elle touche « EDR ou XDR ? ». L'assistant répond en trois phrases simples avec un lien vers chaque catégorie.
- **Alternatives :**
  - Aucune réponse ne convient : l'assistant propose « Parler à quelqu'un », demande l'e-mail et le sujet, puis crée une demande dans le back-office (UC25). Sophie reçoit la réponse par e-mail.
  - Elle veut écrire un message long : lien vers le formulaire de contact (UC14).
- **Règles :** pas d'IA générative en V1 ; questions et réponses éditables dans le back-office (UC26) ; conversations enregistrées.
- **Écrans :** M22, M14.

### UC21 : Gérer le catalogue

- **Acteur :** administrateur (Thomas).
- **Préconditions :** Thomas est connecté au back-office avec la 2FA (UC20).
- **Scénario nominal (créer une offre) :**
  1. Thomas ouvre « Produits ». Le tableau liste les offres, triable par chaque colonne (nom, catégorie, prix, statut, date de mise à jour), avec pagination.
  2. Il clique sur « Nouveau produit » et remplit le nom, la catégorie, la description en FR et en EN, les caractéristiques techniques (liste fermée), les tarifs mensuel et annuel par poste, les images et la priorité d'affichage.
  3. Il enregistre. L'offre apparaît immédiatement sur le site et dans la recherche.
- **Autres scénarios :**
  - Passer un service en « En maintenance » : le CTA du site se désactive aussitôt, les abonnés en cours ne sont pas coupés.
  - Supprimer plusieurs offres : sélection multiple, puis confirmation obligatoire. Une offre avec des abonnés actifs ne peut pas être supprimée, seulement retirée de la vente.
- **Écrans :** D08, maquette 24.

### UC23 : Suivre les ventes sur le tableau de bord

- **Acteur :** administrateur (Thomas).
- **Scénario nominal :**
  1. Le lundi matin, Thomas ouvre le tableau de bord.
  2. Il voit trois graphiques sur les 7 derniers jours : ventes par jour, ventes par catégorie empilées avec le panier moyen de chaque catégorie, répartition des ventes par catégorie.
  3. Il bascule la période sur les 5 dernières semaines pour sa réunion.
- **Règles :** montants HT ; données mises à jour au moins toutes les heures.
- **Écrans :** D08, maquette 23.

## Diagramme des cas d'usage

![Diagramme des cas d'usage V1](diagramme-cas-usage.png)

Le client hérite de tout ce que fait le visiteur et ajoute l'espace client ; Stripe intervient à l'achat et sur les abonnements, le service d'e-mails sur l'espace client et les réponses du support. Les cas d'usage V2 (UC17, UC18, UC27, UC28) ne figurent pas sur le diagramme.

## Hypothèses à valider et suite

Six hypothèses portent les personas ; si le client en contredit une, le persona et les cas d'usage concernés changent.

| Hypothèse | Question liée | Si le client dit non |
| --- | --- | --- |
| La cible est la TPE et la PME, les grands comptes restent chez les commerciaux | Q1, Q2 | Ajouter un parcours devis et des rôles multi-utilisateurs |
| Un compte = une entreprise avec un seul utilisateur en V1 | Q43 | Ajouter des rôles (acheteur, comptable, lecteur), cas d'usage en plus |
| Des clients hors de France dès le lancement, en anglais | Q3, Q73 | Lena devient une cible V2 et l'anglais peut attendre |
| L'essai gratuit existe pour au moins une offre | Q22 | Supprimer UC09 et le bouton « Essayer maintenant » |
| Le back-office est utilisé par une équipe en France | Q12, Q58 | Back-office en anglais seulement, comme le cahier l'autorise |
| Le service s'active par un accès à la console Sentivo envoyé par e-mail | Q38 | Revoir la page de confirmation et l'e-mail |

**Suite.**

- [ ] Relire le document en équipe avec la charte et les maquettes (SCRUM-20).
- [ ] Ajuster les personas après la réunion de cadrage du 05/01/2027.
- [ ] Dessiner les écrans de back-office qui manquent (UC22, UC24, UC25, UC26).
- [ ] Transformer chaque cas d'usage V1 en user stories dans Jira après l'oral du 05/02/2027.
- [ ] Reprendre les personas et le diagramme dans le PPTX de cadrage et le document technique.
