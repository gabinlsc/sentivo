# Sentivo – Justification des choix front-end (SCRUM-27)


11/12/2026 · Gabin (front / UX)

> Version en ligne : https://claude.ai/artifact/76QaeKxrzaph1LiCzikX7X

## Les choix retenus et pourquoi on les défend

Le front de Sentivo repose sur Angular 22 pour le site et le back-office, avec rendu serveur (SSR) et PWA pour le site, PrimeNG pour le back-office et Transloco pour les langues. Ces choix viennent de l'architecture v0.2 (décision de l'équipe du 30/11/2026) et ce document montre qu'ils tiennent face aux alternatives les plus crédibles.

Le cahier des charges laisse le choix technique libre, mais le client veut « valider les piles technologiques choisies » et demande de privilégier la maintenabilité et la scalabilité. Il fixe aussi cinq contraintes qui pèsent directement sur le front :

- un site e-commerce **mobile-first**, puis une application mobile iOS/Android « miroir » avec notifications push et mode hors ligne ;
- un **back-office** complet (CRUD produits, catégories, contenus de l'accueil, commandes, messages, tableau de bord de ventes avec graphiques), qui peut rester en anglais ;
- un site **multilingue**, avec une expérience adaptée aux langues **de droite à gauche** (arabe, hébreu) et un sélecteur de langue dans le menu ;
- l'**accessibilité WCAG 2.1** : lecteurs d'écran, navigation clavier, contrastes ;
- un **design system** unique, sous forme de bibliothèque de composants, partagé entre site, app mobile et back-office.

| Brique | Choix retenu | Rôle dans Sentivo |
| --- | --- | --- |
| Framework | Angular 22 (TypeScript, composants standalone, signals) | Site client et back-office, même socle et mêmes compétences |
| Rendu | Angular SSR (`@angular/ssr`), mode de rendu choisi par route | Pages publiques rendues côté serveur (accueil, catégories, fiche produit) ; compte et checkout rendus dans le navigateur |
| Mobile | `@angular/pwa` en V1, Ionic + Capacitor en V2 | Site installable et cache hors ligne en V1 ; app native qui réutilise le code Angular en V2 |
| Composants site | Bibliothèque maison (Angular CDK + Storybook) aux couleurs de la charte | Design system fidèle à la charte, accessible, compatible RTL |
| Composants back-office | PrimeNG 22 | Tableaux triables, filtres, formulaires et dialogues prêts à l'emploi |
| Langues | Transloco + CDK `Directionality` + propriétés CSS logiques | FR/EN en V1, arabe/hébreu en V2 sans refonte |

## Critères de comparaison

Chaque option est jugée sur huit critères tirés du cahier des charges et de la situation de l'équipe. Les deux premiers pèsent le plus, parce qu'un projet d'étude de six mois à quatre se joue d'abord sur la capacité à livrer.

| Critère | Ce qu'on regarde | Poids | Origine |
| --- | --- | --- | --- |
| Compétences de l'équipe | Ce que Marceau, Gabin, Teddy et Rémi maîtrisent déjà ; temps de montée en compétence | Fort | Équipe de 4, rendu final en juin 2027 |
| Cohérence avec le back C# | Proximité avec ASP.NET Core (typage, injection de dépendances, structure), client d'API généré depuis OpenAPI | Fort | Architecture v0.2 |
| SEO et vitesse mobile (SSR) | Rendu serveur des pages publiques, premier affichage rapide sur 4G | Moyen | Site e-commerce mobile-first |
| Mobile : PWA puis app | Installation, hors ligne, réutilisation du code pour l'app iOS/Android | Moyen | App « miroir » avec push et hors ligne |
| Back-office | Tableaux, filtres, formulaires, graphiques disponibles sans tout coder | Moyen | CRUD + tableau de bord des ventes |
| i18n et RTL | Changement de langue, traductions chargées à la demande, sens d'écriture droite-à-gauche | Moyen | Arabe et hébreu exigés |
| Accessibilité | Composants conformes WCAG 2.1 (clavier, ARIA, focus) | Moyen | WCAG 2.1 exigé |
| Maintenabilité et pérennité | Cadence de versions, durée de support, conventions imposées, tests | Moyen | « Maintenabilité, scalabilité » |

## Framework : Angular face à Next.js et Nuxt

Angular gagne sur les deux critères forts (compétences et cohérence avec le back C#) et fait jeu égal sur le SSR et la PWA. Next.js reste le choix le plus répandu en e-commerce, mais il demanderait à l'équipe d'apprendre React et un modèle serveur nouveau, et ne fournit rien pour le back-office.

| Critère | Angular 22 (retenu) | Next.js 16 (React) | Nuxt 4 (Vue) |
| --- | --- | --- | --- |
| Compétences de l'équipe | Déjà pratiqué par l'équipe ; un seul framework pour site et back-office | React + Server Components + App Router à apprendre | Vue à apprendre ; plus simple que React mais nouveau |
| Cohérence avec le back C# | Très forte : TypeScript strict, classes, injection de dépendances, services, comme ASP.NET Core | Faible : style fonctionnel (hooks), pas d'injection de dépendances | Moyenne : TypeScript possible, pas d'injection de dépendances native |
| SEO et SSR | SSR, prérendu et rendu client choisis route par route, hydratation incrémentale | Excellent : SSR, rendu statique et streaming, référence du marché | Excellent : SSR et rendu hybride par route |
| PWA puis app mobile | `@angular/pwa` officiel (service worker, manifeste) ; Ionic + Capacitor réutilise le code Angular en V2 | Pas de PWA officielle (bibliothèques tierces) ; app via React Native (interface à réécrire) ou Capacitor (export statique obligatoire) | Module PWA communautaire ; Ionic Vue possible |
| Back-office | Router, formulaires réactifs, HTTP, guards inclus ; PrimeNG pour les écrans | Tout à assembler (formulaires, état, bibliothèque UI) | À assembler, écosystème plus petit |
| i18n et RTL | Transloco + CDK `Directionality` | next-intl, RTL à gérer soi-même | @nuxtjs/i18n, RTL à gérer soi-même |
| Accessibilité | Angular CDK (a11y : piège à focus, annonces ARIA) et Angular Aria stable en v22 | Dépend de la bibliothèque choisie (Radix, React Aria) | Dépend de la bibliothèque choisie |
| Maintenabilité | Conventions imposées, 1 version majeure par an depuis la v22, 24 mois de support par version, migrations automatiques (`ng update`) | Liberté totale, donc conventions à fixer ; rythme de patchs de sécurité soutenu en 2026 | Bonne, communauté plus petite |
| Verdict | **Retenu** | Bonne alternative si l'équipe connaissait React | Alternative crédible, sans avantage décisif |

Points à connaître sur Angular 22 (sorti le 3 juin 2026, dernière version 22.3.3 du 9 décembre 2026) : support actif jusqu'au 30 juin 2027 et correctifs de sécurité jusqu'au 30 juin 2028, donc couvert pendant tout le projet. La v22 rend la stratégie `OnPush` par défaut, stabilise les Signal Forms et Angular Aria, et exige TypeScript 6. Depuis la v22, Angular sort une version majeure par an au lieu de deux : Angular 23 est visé pour juin 2027, après le rendu final. Le projet entier se fera donc sur la v22, sans montée de version majeure en cours de route.

## Bibliothèque de composants : PrimeNG face à Angular Material

PrimeNG est retenu pour le back-office parce qu'il fournit d'emblée les écrans de gestion décrits au cahier (tableaux avec tri, filtres, pagination, sélection multiple, dialogues de confirmation). Le site client, lui, utilise une bibliothèque maison construite sur Angular CDK, pour rester fidèle à la charte Sentivo et maîtriser l'accessibilité et le RTL.

| Critère | PrimeNG 22 (retenu pour le back-office) | Angular Material 22 | Bibliothèque maison sur CDK (retenu pour le site) |
| --- | --- | --- | --- |
| Couverture fonctionnelle | Plus de 80 composants : table avancée (filtres par colonne, tri multiple, export, édition en ligne), arbre, upload, éditeur, calendrier, graphiques | Une trentaine de composants ; table de base, filtres et export à coder | Seulement ce que l'on construit : bouton, carte produit, badge de statut, stepper du checkout, etc. |
| Temps pour un écran CRUD | Court : un gabarit liste + formulaire réutilisé pour chaque ressource | Moyen : la table demande du code autour | Long : inadapté au back-office |
| Fidélité à la charte | Bonne : thèmes par jetons de design (design tokens), on y injecte la sarcelle, l'ambre et IBM Plex | Moyenne : forte identité Material Design, difficile à effacer | Totale : construite à partir des jetons de la charte (`sentivo-tokens.json`) |
| Accessibilité | Attributs ARIA et clavier prévus, à vérifier avec axe | Très bonne, portée par l'équipe Angular (CDK, Angular Aria) | Sous notre contrôle, testée avec axe et Playwright |
| RTL | Supporté, mais inutile : back-office en anglais | Supporté via CDK `Directionality` | Prévu dès le départ (propriétés CSS logiques) |
| Pérennité | Éditeur PrimeTek, licence MIT, version 22.1.6 du 27/11/2026 alignée sur Angular 22 | Équipe Google, version alignée sur Angular | Dépend de nous, documentée dans Storybook |
| Verdict | **Retenu pour le back-office** | Alternative sérieuse, plus sobre mais moins complète pour un back-office | **Retenu pour le site** |

Ce découpage répond à l'exigence d'un design system unique : les jetons de la charte (couleurs, typographie, espacements) alimentent à la fois la bibliothèque maison et le thème PrimeNG, donc site, back-office et future app partagent la même identité. Point de vigilance : PrimeTek propose un support long terme payant (« LTS ») pour les anciennes versions, donc on reste sur la version majeure alignée sur Angular et on suit ses mises à jour mineures.

React-Admin, souvent cité pour les back-offices, a été écarté : il est excellent pour générer un CRUD à partir d'une API REST, mais il imposerait React à côté d'Angular, donc deux frameworks à maîtriser et aucun composant partagé avec le site.

## Langues : Transloco face à ngx-translate et à l'i18n native d'Angular

Transloco est retenu parce qu'il change de langue sans recharger la page, charge les traductions à la demande et fonctionne avec le rendu serveur, tout en restant activement maintenu. L'i18n native d'Angular est plus performante mais impose un build et un déploiement par langue, ce qui alourdit la chaîne Docker pour une équipe de quatre.

| Critère | Transloco 8 (retenu) | ngx-translate 18 | i18n native (`@angular/localize`) |
| --- | --- | --- | --- |
| Changement de langue | Instantané, sans rechargement (bouton du menu demandé au cahier) | Instantané, sans rechargement | Rechargement vers une autre version du site (`/fr`, `/en`, `/ar`) |
| Chargement des traductions | Fichiers JSON chargés à l'exécution, découpables par « scope » (checkout, compte…) et chargés à la demande | Fichiers JSON chargés à l'exécution, pas de découpage natif | Traductions compilées dans le code |
| Build et déploiement | Un seul build pour toutes les langues | Un seul build | Un build par langue, à multiplier dans Docker et la CI |
| SSR | Compatible, documenté | Compatible | Compatible |
| Dates, prix, pluriels | Plugins `transloco-locale` (formats € et dates par pays) et `transloco-messageformat` (pluriels ICU) | Extensions tierces | Natif (ICU), très complet |
| Outillage | Gestionnaire de clés (extraction, clés manquantes), API par signals | Éditeur payant BabelEdit proposé par l'éditeur | Extraction XLIFF officielle |
| Maintenance | Organisation jsverse, licence MIT, environ 80 000 téléchargements par semaine | Seule la dernière version majeure est supportée ; support des anciennes versions payant via HeroDevs | Équipe Angular |
| Verdict | **Retenu** | Alternative valable, moins outillée | Meilleure performance, trop lourde à déployer pour nous |

Le RTL ne dépend pas de la bibliothèque de traduction. Il repose sur trois éléments : l'attribut `dir="rtl"` posé sur la page selon la langue, le service `Directionality` d'Angular CDK que lisent les composants, et des propriétés CSS logiques (`margin-inline-start` plutôt que `margin-left`). Ajouter l'arabe ou l'hébreu en V2 demandera donc des fichiers de traduction et une recette visuelle, pas une refonte. La police IBM Plex choisie dans la charte couvre l'arabe et l'hébreu.

## Rendu serveur et PWA : ce que ça apporte à Sentivo

Le rendu serveur sert le référencement et la vitesse sur mobile ; la PWA donne dès la V1 un site installable avec un cache hors ligne, en attendant l'app native de la V2. Angular permet de choisir le mode de rendu route par route, ce qui évite de payer le coût du serveur là où il n'apporte rien.

| Page | Mode de rendu | Raison |
| --- | --- | --- |
| Accueil, catégories, fiche produit | Rendu serveur (SSR) | Pages à référencer ; contenu modifié depuis le back-office, donc rendu à chaque visite plutôt que pré-généré |
| À propos, CGV, mentions légales, FAQ | Prérendu au build | Contenu stable, servi comme un fichier statique |
| Recherche | Rendu serveur au premier appel, puis navigateur | Lien partageable avec filtres dans l'URL, puis filtres instantanés |
| Panier, checkout, espace client | Navigateur uniquement | Données personnelles, rien à référencer, formulaire Stripe Elements côté navigateur |

Ce que la PWA (`@angular/pwa`, service worker officiel d'Angular) apporte en V1 :

- **installation** sur l'écran d'accueil grâce au manifeste, icône et couleurs de la charte ;
- **cache** de l'application et des images produits, donc des visites suivantes plus rapides en 4G ;
- **page hors ligne** propre au lieu de l'erreur du navigateur ;
- **notifications web** (renouvellement d'abonnement, facture disponible) si le temps le permet, y compris sur iPhone depuis iOS 16.4 pour un site installé.

La PWA ne remplace pas l'application demandée au cahier, qui veut des interactions natives iOS et Android. Elle sert de première étape : en V2, Ionic et Capacitor emballent le même code Angular (services, client d'API, traductions) dans une app native, avec push et mode hors ligne complet. Capacitor accepte aussi une app React, mais une app Next.js bâtie sur le rendu serveur devrait d'abord être convertie en export statique, ce qui retire une partie de ses avantages.

## Risques et parades

Aucun de ces risques ne remet en cause les choix ; chacun a une parade simple à mettre en place dès le démarrage du développement.

| Risque | Effet possible | Parade |
| --- | --- | --- |
| Courbe d'apprentissage des nouveautés Angular (signals, `OnPush` par défaut, nouveau contrôle de flux `@if` / `@for`) | Code hétérogène entre les quatre développeurs | Projet généré avec Angular CLI 22, règles ESLint communes, un composant modèle relu en équipe |
| Erreurs propres au rendu serveur (accès à `window` ou `localStorage` côté serveur) | Page qui plante en SSR mais pas en local | Tests Playwright sur le build SSR dans la CI ; accès navigateur isolés dans des services |
| Thème PrimeNG trop éloigné de la charte | Back-office visuellement décalé | Preset PrimeNG alimenté par `sentivo-tokens.json` dès le premier écran |
| Mise en page cassée en droite-à-gauche découverte tard | Reprise de nombreux écrans en V2 | Règle de lint sur les propriétés CSS physiques ; page de test en `dir="rtl"` dans Storybook dès la V1 |
| Accessibilité dégradée par des composants tiers | Non-conformité WCAG 2.1 | Tests axe automatiques dans la CI et contrôle clavier manuel à chaque recette |
| Montée de version d'une bibliothèque pendant le projet | Migration non prévue | Versions figées dans `package-lock.json`, Renovate ou Dependabot pour les correctifs mineurs |

## Arguments pour l'oral du 05/02/2027

Ces phrases sont faites pour être dites telles quelles, en une ou deux respirations. Les questions probables du jury viennent ensuite, avec une réponse courte.

**Les cinq phrases clés**

1. « Un seul framework, Angular, pour le site et le back-office : quatre développeurs qui partagent le même code, les mêmes composants et les mêmes règles. »
2. « Angular ressemble à notre back en C# : TypeScript strict, injection de dépendances, services. Et le client d'API est généré depuis l'API, donc une erreur de contrat casse la compilation au lieu de casser la production. »
3. « Les pages publiques sont rendues côté serveur pour le référencement et la vitesse sur mobile ; le panier et le compte restent dans le navigateur. On choisit page par page. »
4. « La PWA donne dès la V1 un site installable avec un cache hors ligne ; en V2, Ionic et Capacitor transforment le même code en app iOS et Android. »
5. « L'arabe et l'hébreu sont prévus dès maintenant : Transloco pour les textes, le CDK d'Angular et des CSS logiques pour le sens d'écriture. En V2, il ne restera que les traductions. »

**Questions probables et réponses courtes**

| Question du jury | Réponse |
| --- | --- |
| Pourquoi pas React et Next.js, plus répandus ? | Next.js est excellent en SSR, mais il aurait fallu apprendre React et assembler nous-mêmes formulaires, état et bibliothèque UI. Angular fournit tout cela, l'équipe le pratique déjà et il couvre aussi bien nos besoins SSR et PWA. |
| Angular n'est-il pas trop lourd pour un site e-commerce ? | Plus depuis les composants standalone, les signals et l'hydratation incrémentale : on ne charge que le code de la page visitée, et le rendu serveur affiche le contenu avant même le JavaScript. On le vérifiera avec Lighthouse. |
| Pourquoi deux approches de composants, PrimeNG et une bibliothèque maison ? | Le back-office a besoin de tableaux de gestion complets, que PrimeNG fournit. Le site doit coller à la charte et être parfaitement accessible, ce qu'on maîtrise mieux avec nos propres composants. Les deux partagent les mêmes jetons de couleurs et de typographie. |
| Pourquoi pas l'i18n native d'Angular ? | Elle impose un build par langue. Avec Transloco on garde un seul build, on change de langue sans recharger, et on charge les traductions par morceaux. |
| Le choix tiendra-t-il dans le temps ? | Angular 22 est supporté jusqu'en juin 2028 et Angular passe à une version majeure par an. PrimeNG et Transloco suivent ses versions. |
| Comment garantissez-vous l'accessibilité ? | Composants construits sur Angular CDK, tests axe automatiques dans la CI, contrôle clavier et lecteur d'écran à chaque recette, contrastes de la charte vérifiés en WCAG AA. |

## Sources et versions vérifiées le 11/12/2026

| Bibliothèque | Version de référence | Source |
| --- | --- | --- |
| Angular | 22.3.3 (9 déc. 2026), support actif jusqu'au 30/06/2027, sécurité jusqu'au 30/06/2028 | [endoflife.date](https://endoflife.date/angular) |
| Angular 22 (nouveautés) | Sortie le 3 juin 2026 : OnPush par défaut, Signal Forms et Angular Aria stables, TypeScript 6 | [InfoQ](https://infoq.com/news/2026/08/angular-v22-released) |
| Cycle de versions Angular | Une majeure par an depuis la v22, Angular 23 visé pour juin 2027, 24 mois de support | [angular.love](https://angular.love/angular-new-release-cycle-release-schedule-change-explained) |
| PrimeNG | 22.1.6 (27 nov. 2026) | [releasealert.dev](https://releasealert.dev/npmjs/_/primeng) |
| Transloco | 8.x (8.3.0 publiée), organisation jsverse | [npm](https://npmjs.com/package/@jsverse/transloco), [GitHub](https://github.com/jsverse/transloco), [unpkg](https://unpkg.com/@jsverse/transloco@8.3.0/README.md) |
| ngx-translate | 18 (Angular 18 à 22), seule version supportée | [compatibilité](https://ngx-translate.org/getting-started/angular-compatibility/), [support](https://ngx-translate.org/support/) |
| Next.js | 16.5 (2 déc. 2026) | [blog Next.js](https://nextjs.org/blog?page=1) |
| Nuxt | 4.7.1 (30 nov. 2026) | [changelog Nuxt](https://nuxt.com/changelog) |

Exigences front citées : sujet B3 Sentivo (`sujet-b3.pdf`), sections Design System, i18n, a11y, Différence entre app mobile et web mobile, Choix techniques. Choix de stack : architecture v0.2 (`architecture/sentivo-architecture.html`).
