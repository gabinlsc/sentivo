# Projet Sentivo : état d'avancement au 11 décembre 2026

Projet d'étude Bachelor Développeur B3 (2026/2027). Le client fictif Sentivo, éditeur de solutions de cybersécurité en SaaS (SOC, EDR, XDR, sécurité cloud), veut une plateforme e-commerce : un site mobile-first, une application mobile et un back-office. Le cahier des charges est volontairement trop large et parfois contradictoire. Le travail de cette première phase consiste donc à cadrer le besoin avec le client, à le réduire à un MVP tenable et à justifier chaque choix, avant d'écrire la moindre ligne de code.

**Équipe**
- Marceau : chef de projet et front
- Gabin : front et UX
- Teddy : back, données et sécurité
- Rémi : full stack, intégration, CI/CD et paiement

**Où on en est, en une phrase :** la phase de cadrage est bien avancée. L'analyse du cahier des charges, les questions au client, la charte graphique, les maquettes complètes (mobile, desktop, back-office), une proposition d'architecture, les personas et la justification des choix front-end sont produits. On attend maintenant les réponses du client pour figer le périmètre V1, puis on prépare le support et l'oral de cadrage du 5 février 2027.

---

## 1. Contenu du dépôt

| Dossier | Contenu | À ouvrir avec |
|---|---|---|
| `docs/01-sujet-et-modalites/` | Sujet du projet B3 (cahier des charges Sentivo) et modalités d'évaluation des apprenants | Lecteur PDF |
| `docs/02-cadrage-besoin/` | Les 90 questions au client, la version courte de 14 questions prioritaires, les personas et cas d'usage avec leur diagramme | Éditeur de texte ou Markdown |
| `docs/03-charte-graphique/` | Page complète de la charte et des maquettes, planche de charte en SVG, jetons de design pour Figma | Navigateur (HTML), Figma |
| `docs/04-maquettes/` | Les 42 écrans en SVG à importer dans Figma, les aperçus PNG de la maquette native (45 écrans et 5 vues d'ensemble), le script qui construit la maquette Figma interactive | Visionneuse d'images, Figma |
| `docs/05-architecture/` | Architecture cible v0.2 (page HTML autonome) et justification des choix front-end | Navigateur, éditeur Markdown |
| `docs/06-suivi-projet/` | Comptes rendus du 4 décembre et export de l'état des tickets Jira (CSV) | Éditeur de texte, tableur |
| `docs/07-support-cadrage/` | Trame et gabarit PowerPoint du support de la réunion de cadrage du 05/02/2027, avec aperçu PDF | PowerPoint (polices IBM Plex à installer) |

Pour un aperçu rapide sans rien installer : ouvrir `docs/04-maquettes/apercus-png/00-vue-mobile.png`, `00-vue-desktop.png` et `00-vue-backoffice.png`, puis `docs/05-architecture/architecture-sentivo-v0.2.html` dans un navigateur.

---

## 2. Ce qui a été produit, livrable par livrable

### 2.1 Analyse du cahier des charges et questions au client (Jira SCRUM-11, 12, 13 : terminés)

Fichiers : `docs/02-cadrage-besoin/questions-client-90-questions.md` et `questions-client-14-prioritaires.txt`

- Lecture critique du cahier des charges v1.0 et liste des zones d'ombre, des contradictions et des exigences contraires aux bonnes pratiques.
- **90 questions** classées par thème (cible, catalogue, achat, abonnements, paiement, back-office, international, mobile, sécurité, etc.), avec renvoi à la page du cahier des charges, et un bloc de **12 questions prioritaires** en tête.
- Une **version courte de 14 questions**, validée par l'équipe, pour la réunion.
- Quand le cahier des charges est ambigu ou discutable, la question porte une **proposition** de notre part. Sans réponse du client, on avance sur cette proposition. Les principales :
  - compte obligatoire, pas d'achat en invité (abonnements B2B) ;
  - paiement délégué à Stripe, aucun numéro de carte ni CVV stocké (PCI-DSS) ;
  - statut de service (disponible, en maintenance, indisponible) à la place d'un « stock », qui n'a pas de sens pour du SaaS ;
  - recherche : 100 ms mesurés côté serveur au 95e centile, ordre exact > commence par > contient > tolérance aux fautes ;
  - prix affichés HT, renouvellement automatique ;
  - site mobile-first installable (PWA) en V1, application native reportée en V2 ;
  - chatbot sous forme de FAQ guidée en V1 plutôt qu'une IA générative ;
  - français et anglais en V1, architecture prête pour les langues de droite à gauche ;
  - codes promo en V2, accessibilité WCAG AA, double authentification des administrateurs par application TOTP ou clé (pas de SMS).
- Les questions ont été envoyées au client. **Les réponses sont attendues** (SCRUM-14, suivi par Marceau).

Remarque : les deux fichiers de questions mentionnent encore une réunion le 05/01/2027. Elle a été décalée d'un mois, au 05/02/2027.

### 2.2 Personas, parcours et cas d'usage (Jira SCRUM-15 : produit, ticket à clôturer)

Fichiers : `docs/02-cadrage-besoin/personas-cas-usage.md` et `diagramme-cas-usage.png`

- **4 personas** : Karim, DSI de PME, et Sophie, dirigeante de TPE, qui sont les acheteurs principaux ; Lena, responsable sécurité d'une ETI internationale, en acheteuse secondaire ; Thomas, responsable e-commerce chez Sentivo, qui utilise le back-office. Le particulier est exclu de la cible.
- **27 cas d'usage** classés pour le MVP : 11 en V1 tels que décrits dans le cahier des charges, 12 en V1 simplifiée (en suivant nos propositions au client) et 4 reportés en V2 (application native, double authentification côté client, rôles multiples d'administrateur, codes promo). Chaque cas d'usage est relié aux personas, à la question client concernée et aux écrans de maquette.
- **7 cas d'usage détaillés** : recherche, fiche produit, commande et paiement, abonnements, assistant, gestion du catalogue et tableau de bord des ventes.
- **Diagramme des cas d'usage** de la V1, avec Stripe et le service d'e-mails comme systèmes externes.
- Le document a aussi mis en évidence les écrans du back-office qui n'ont pas encore de maquette : contenus de l'accueil, commandes, demandes de support et FAQ.

Ce document alimente le périmètre V1 (SCRUM-16), le futur backlog et les diapositives « parcours, cas d'usage et maquettes » (SCRUM-36).

### 2.3 Charte graphique (Jira SCRUM-18 et 20 : terminés)

Fichiers : `docs/03-charte-graphique/`

Le cahier des charges exige un design system aligné sur la charte Sentivo, mais n'en fournit aucune. Nous avons donc proposé une charte v0.1, enrichie en v0.2 puis en v0.3 (écrans secondaires, 11/12/2026), à faire valider par le client.
- **Logo** : symbole radar (carré sarcelle, deux cercles, secteur ambre) et mot « sentivo » en minuscules.
- **Couleurs** : sarcelle `#0B6B6B` pour les actions, nuit `#0B1620` pour les visuels et le pied de page, ambre `#E3A32B` en accent rare (panier, focus), sarcelle clair `#3BB3AE` pour les données, plus une gamme de neutres.
- **Statuts de service** : disponible (vert), maintenance (brun ambré), indisponible (rouge brique), toujours avec une forme et un libellé en plus de la couleur, pour l'accessibilité.
- **Couleurs des catégories** pour les graphiques (SOC, EDR, XDR, Cloud), vérifiées pour les daltoniens.
- **Typographie** : IBM Plex Sans Condensed pour les titres, Plex Sans pour le texte, Plex Mono pour les prix et étiquettes. Choisie parce qu'elle couvre aussi l'arabe et l'hébreu, utile pour l'international.
- `sentivo-tokens-figma.json` : jetons de couleurs, textes, rayons et espacements, à importer dans Figma avec le plugin Tokens Studio.

### 2.4 Maquettes (Jira SCRUM-19 et 20 : terminés)

Fichiers : `docs/04-maquettes/`

- **Parcours couvert** : accueil, catégorie, recherche et filtres, fiche produit, panier, tunnel d'achat en 4 étapes (compte, code de vérification, facturation avec SIREN et TVA, paiement Stripe), paiement en cours, confirmation, connexion, inscription, mes abonnements, mes commandes, paramètres de paiement, contact et FAQ, assistant, et back-office en anglais. Ajoutés en v0.3 : back-office complet (connexion 2FA, création et modification de produit avec confirmation de suppression, contenus de l'accueil, commandes et détail, demandes de support, réponses de l'assistant, cas d'usage UC20 à UC26), mot de passe oublié en trois écrans, pages 404 et 500, quatre e-mails transactionnels, accueil en arabe de droite à gauche.
- `ecrans-svg/` : 42 écrans en SVG, avec de vrais calques texte, à glisser dans Figma (mode d'emploi dans `LISEZMOI-import-figma.md`).
- `figma-maquette-native/` : un script à coller dans le plugin Figma « Scripter » qui construit toute la maquette nativement dans un fichier Figma neuf : 28 styles de couleur, 14 styles de texte, 28 composants à variantes en auto-layout, 19 écrans mobiles plus 3 superpositions, 18 écrans desktop (dont 10 de back-office) plus une superposition, 4 e-mails, et un prototype animé (survols, carrousels, calcul du prix mensuel ou annuel, FAQ dépliable, assistant qui répond, notification d'ajout au panier, etc.).
- `apercus-png/` : un rendu de chaque écran de la maquette native, pour la consulter sans Figma.
- Les maquettes reprennent les propositions faites au client : compte obligatoire, code de vérification à 6 chiffres, SIREN et TVA, paiement Stripe, prix HT avec TVA au panier, pas de code promo en V1.
- **Reste à faire** : intégrer les retours du client (questions Q22 essai gratuit, Q55 chat en direct, Q60 remboursements, Q65 double authentification, Q73 langues de droite à gauche), puis les écrans annexes du back-office (abonnements, clients, paramètres) et les pages de contenu (mentions légales, CGV). Pas de thème sombre en V1.

### 2.5 Architecture cible v0.2 (Jira SCRUM-21 et 22 : terminés)

Fichier : `docs/05-architecture/architecture-sentivo-v0.2.html` (s'ouvre directement dans un navigateur)

Proposition construite sur la stack maîtrisée par l'équipe :
- **Front** : site Angular avec rendu côté serveur, installable en PWA, traduit avec Transloco et prêt pour les langues de droite à gauche ; back-office Angular avec PrimeNG, en anglais.
- **Entrée unique** : passerelle YARP (routage, limitation de débit, en-têtes de sécurité).
- **API** : ASP.NET Core (.NET 10 LTS) en monolithe modulaire, un projet C# par module ; EF Core sur PostgreSQL, FluentValidation, ASP.NET Identity (sessions par cookie, double authentification TOTP).
- **Traitements de fond** : worker .NET avec Hangfire sur PostgreSQL.
- **Données** : PostgreSQL, y compris pour la recherche (extension pg_trgm), managé en production.
- **Services** : Stripe (source de vérité des paiements et abonnements), Brevo pour les e-mails, Matomo, Sentry et Serilog pour la mesure et les journaux.
- **Hébergement** : machine virtuelle en France avec Docker Compose, base et fichiers hors de la machine ; intégration et déploiement continus avec GitHub Actions.
- **Application mobile** : reportée en V2, en Ionic/Capacitor.
- La page présente le schéma, le rôle de chaque brique, trois parcours de bout en bout, **sept décisions d'architecture à défendre** (DA-01 à DA-07), la couverture des exigences de sécurité, RGPD et performance, le découpage V1/V2 et **les hypothèses** liées aux questions au client.

### 2.6 Justification des choix front-end (Jira SCRUM-27 : produit, ticket à clôturer)

Fichier : `docs/05-architecture/justification-front-end.md`

Argumentaire daté du 11/12/2026 qui montre que les choix front de l'architecture v0.2 tiennent face aux alternatives les plus crédibles :
- **Framework** : Angular face à Next.js et Nuxt, pour le site et le back-office.
- **Composants** : PrimeNG face à Angular Material pour le back-office.
- **Langues** : Transloco face à ngx-translate et à l'i18n native d'Angular, avec la prise en charge des langues de droite à gauche.
- **Rendu serveur et PWA** : ce qu'ils apportent au site mobile-first, et pourquoi l'application native peut attendre la V2.
- Critères de comparaison, risques et parades, **arguments prêts pour l'oral du 05/02/2027**, et sources avec versions vérifiées.

À réutiliser dans les diapositives d'architecture (SCRUM-37) et dans le document technique de cadrage.

### 2.7 Organisation et suivi

Fichiers : `docs/06-suivi-projet/`
- **Jira** (site de Teddy) : projet « Sentivo » pour la roadmap macro de Teddy, et projet « Sentivo Réalisation » (clé SCRUM) avec 6 epics de cadrage et 35 tâches, dépendances, dates de début et d'échéance, et répartition équilibrée entre les quatre membres.
- **Comptes rendus du 4 décembre** : version équipe et version individuelle de Gabin.

### 2.8 Trame et gabarit du support de cadrage (Jira SCRUM-34 : en cours)

Fichiers : `docs/07-support-cadrage/`
- Gabarit PowerPoint aux couleurs de la charte (thème « Sentivo », huit dispositions réutilisables, logo et pied de page sur les dispositions).
- Trame de 32 diapos qui suit le plan de la réunion de cadrage (modalités, section 5.1), avec un porteur et une durée par partie, pré-remplie à partir des livrables existants.
- Les contenus qui dépendent des réponses du client portent une étiquette ambre avec le numéro de question ; les parties à finaliser portent le ticket Jira de leur porteur (SCRUM-35 à 38). Mode d'emploi : `docs/07-support-cadrage/LISEZMOI.md`.

---

## 3. État des tickets Jira au 11 décembre 2026

Export complet : `docs/06-suivi-projet/jira-tickets-2026-12-11.csv`

Sur les 35 tâches de cadrage : **8 terminées**, **2 en cours de revue**, **3 en cours**, **22 à faire**. Avec les personas et la justification front-end produits aujourd'hui, 10 tâches sont en réalité terminées.

| Epic | Responsable | Échéance | État |
|---|---|---|---|
| SCRUM-5 · Recueil et analyse du besoin | Marceau | 17/01/2027 | En cours : analyse, questions et relecture terminées ; envoi et suivi des réponses en cours ; personas produits ; périmètre V1/V2 et intégration des réponses à faire |
| SCRUM-6 · UX, charte et maquettes | Gabin | 06/12/2026 | Tâches toutes terminées (charte, maquettes, relecture en équipe) ; l'epic peut être clôturé |
| SCRUM-7 · Architecture et choix techniques | Teddy | 03/01/2027 | En cours : architecture v0.2 rédigée et relue ; bilan des compétences et benchmark back-end en revue ; justification front-end produite ; POC, benchmark paiement/hébergement et architecture finale à faire |
| SCRUM-8 · Organisation, planning et risques | Marceau | 10/01/2027 | En cours : rôles en cours de validation ; méthode de travail, planning, SWOT, risques et RACI à faire |
| SCRUM-9 · Support PPTX et réunion de cadrage | Marceau | 05/02/2027 | À faire |
| SCRUM-10 · Document technique de cadrage | Marceau | 12/02/2027 | À faire |

**Tâches terminées**
- SCRUM-11 Analyser le cahier des charges (Gabin)
- SCRUM-12 Rédiger les questions au client (Gabin)
- SCRUM-13 Relire et valider en équipe les questions (Gabin)
- SCRUM-18 Charte graphique v0.1 (Gabin)
- SCRUM-19 Maquettes mobile, desktop et back-office (Gabin)
- SCRUM-20 Relecture de la charte et des maquettes en équipe (Gabin)
- SCRUM-21 Architecture v0.2 Angular + .NET (Gabin)
- SCRUM-22 Relire et challenger l'architecture (Teddy)

**Produits, à passer en Terminé dans Jira**
- SCRUM-15 Personas, parcours et cas d'usage (Gabin, échéance 18/12)
- SCRUM-27 Justifier les choix front-end (Gabin, échéance 18/12)

**En revue ou en cours**
- SCRUM-23 Bilan des compétences de l'équipe (Teddy, en revue, échéance 09/12 dépassée)
- SCRUM-25 Benchmark back-end, base de données et authentification (Teddy, en revue)
- SCRUM-14 Envoyer les questions au client et suivre les réponses (Marceau)
- SCRUM-29 Valider la répartition des rôles (Marceau, échéance 07/12 dépassée)

**Prochaines échéances à surveiller**
- 11/12 : SCRUM-30 Méthode de travail, outils et rituels (Rémi), encore à faire
- 16/12 : SCRUM-24 POC technique sur les points à risque (Rémi), démarré d'après le compte rendu du 4/12 mais encore « à faire » dans Jira
- 18/12 : SCRUM-26 Benchmark paiement, hébergement et CI/CD (Rémi), SCRUM-31 planning macro et SCRUM-33 RACI (Marceau)

---

## 4. Échéances

Les dates de cadrage ont été **décalées d'un mois** par rapport au PDF des modalités. Les rendus finaux de juin **ne bougent pas**.

| Date | Livrable | Bloc |
|---|---|---|
| 05/02/2027 | Dépôt du support PPTX de cadrage sur César et oral de cadrage de 45 min en jeu de rôle avec le client | Bloc 1 |
| 12/02/2027 | Document technique de cadrage (PDF) sur César | Bloc 1 |
| 23/04/2027 | Support technique intermédiaire (date à confirmer) | |
| 13/06/2027 | Dépôt du PPTX de soutenance | Blocs 2 et 4 |
| 14/06/2027 | Soutenance avec démonstration : 40 min de présentation et 20 min de questions | Blocs 2 et 4 |
| 21/06/2027 | Dossier d'architecture technique, dossier de conception et réalisation, analyse personnelle (individuelle) sur César | Blocs 2, 3 et 4 |

Nommage imposé des fichiers : `2026_2027_B3_DEV_NOM1_NOM2_..._TYPE.pdf`, avec TYPE parmi DOCUMENT_TECHNIQUE_DE_CADRAGE, DOSSIER_ARCHITECTURE_TECHNIQUE, DOSSIER_CONCEPTION_REALISATION_TECHNIQUE, SOUTENANCE, ANALYSE_PERSONNELLE.

---

## 5. Points bloquants et prochaines étapes

**Point bloquant :** les réponses du client aux questions de cadrage. Elles conditionnent le périmètre V1, plusieurs hypothèses d'architecture (catalogue, activation du service, comptes entreprise, essai gratuit) et certains choix graphiques. Sans réponse, on continue sur nos propositions et on les fera valider à l'oral du 5 février.

**D'ici fin décembre**
1. Clôturer dans Jira SCRUM-15, SCRUM-27 et l'epic SCRUM-6.
2. Finaliser le bilan des compétences et le benchmark back-end (Teddy), lancer le benchmark paiement, hébergement et CI/CD (Rémi).
3. Présenter le POC technique à l'équipe (Rémi).
4. Valider les rôles, la méthode de travail, le planning macro jusqu'en juin et le RACI (Marceau, Rémi).

**En janvier**
5. Intégrer les réponses du client : hypothèses, périmètre V1/V2, maquettes et architecture (SCRUM-16, 17).
6. Finaliser l'architecture cible avec schéma, modules et flux (Teddy, 03/01).
7. SWOT et risques majeurs avec leurs mitigations (Marceau, 10/01).
8. Préparer la trame du support aux couleurs de la charte (Gabin, 15/01), puis chacun ses diapositives (28/01).

**Début février**
9. Assembler le support (01/02), répéter l'oral (03/02), déposer le PPTX et mener la réunion de cadrage (05/02).
10. Rédiger, relire et déposer le document technique de cadrage (10 au 12/02).
11. Après le compte rendu du 05/02 : créer le backlog produit (user stories) dans Jira pour démarrer la réalisation.
