# Questions de cadrage — Plateforme e-commerce Sentivo

**Projet :** plateforme e-commerce Sentivo (site mobile-first, application mobile, back-office)
**Document de référence :** cahier des charges v1.0
**Réunion de cadrage :** 05/01/2027

## Comment lire ce document

Ces questions sont issues de notre analyse du cahier des charges v1.0. Les numéros de page renvoient à ce document.

Certaines questions sont ouvertes : nous avons besoin de votre réponse pour dimensionner le projet. D'autres sont accompagnées d'une **proposition** : le cahier des charges y est ambigu, contradictoire ou contraire à une bonne pratique, et nous indiquons la solution que nous recommandons. Pour ces dernières, un simple accord de votre part suffit.

Vous pouvez répondre directement sous chaque question. Les points que vous n'aurez pas pu traiter par écrit seront abordés lors de la réunion du 05/01/2027 ; sans retour de votre part, nous travaillerons sur la base de nos propositions et les présenterons pour validation lors de cette réunion.

---

## Les 12 questions prioritaires

Ce sont celles dont la réponse change le plus le périmètre et l'architecture. Si vous ne deviez répondre qu'à une partie du document avant la réunion, ce serait celles-ci. Chacune renvoie à la question détaillée correspondante.

1. **Cible.** Quelle taille d'entreprise visez-vous en priorité, et les grands comptes continueront-ils de passer par vos commerciaux ? *(voir Q1 et Q2)*
2. **Catalogue.** Combien d'offres et de catégories au lancement, et avec quels modèles tarifaires ? *(voir Q16 et Q17)*
3. **Activation du service.** Une fois la commande payée, comment le client accède-t-il concrètement au service ? *(voir Q38)*
4. **Compte obligatoire.** Pour des abonnements entre entreprises, nous proposons de rendre le compte obligatoire et de supprimer l'achat en invité. *(voir Q32)*
5. **International.** Quels pays, langues et devises au lancement ? *(voir Q3 et Q73)*
6. **Essai gratuit.** Quelle durée, avec ou sans carte bancaire, et que se passe-t-il à la fin de l'essai ? *(voir Q22)*
7. **Renouvellement.** Nous proposons un renouvellement automatique. Que se passe-t-il en cas d'échec de paiement ? *(voir Q44 et Q47)*
8. **Comptes entreprise.** Un compte représente-t-il une personne, ou une entreprise avec plusieurs utilisateurs et des rôles ? *(voir Q43)*
9. **Application mobile.** Nous proposons un site mobile-first installable (PWA) en V1 et de reporter l'application native en V2. *(voir Q67 et Q69)*
10. **Chatbot.** Nous proposons une FAQ guidée en V1 plutôt qu'une IA générative. *(voir Q54)*
11. **Facturation électronique.** Quelle est la taille de Sentivo (PME, ETI ou grande entreprise) et quelle plateforme agréée utilisez-vous pour la facturation électronique ? *(voir Q50)*
12. **Back-office.** L'équipe qui utilisera le back-office travaille-t-elle en France, et a-t-elle besoin d'une interface en français ? *(voir Q58 et Q73)*

---

## 1. Contexte et cible (p. 3)

**1.** Le cahier des charges indique que vous vendez aux entreprises (p. 3). Quelle taille d'entreprise visez-vous en priorité via le site (TPE, PME, ETI, grands comptes) ? Pouvez-vous nous confirmer que la vente aux particuliers est exclue ?

**2.** Le site doit-il compléter votre réseau commercial actuel ou le remplacer à terme ? Les grands comptes continueront-ils de passer par vos commerciaux et par des devis, le site ciblant plutôt les petites structures ?

**3.** Vous visez une « clientèle internationale » (p. 3). Quels pays ouvrez-vous au lancement, et lesquels envisagez-vous dans un second temps ? Ce choix détermine les devises, les règles de TVA et les moyens de paiement à prévoir.

**4.** Quels volumes attendez-vous la première année : visiteurs par jour, commandes par mois, nombre de comptes clients ? Même un ordre de grandeur nous permet de dimensionner l'hébergement et la recherche.

**5.** Une date de mise en ligne est-elle imposée par un événement (salon, lancement commercial, fin d'exercice) ?

**6.** Quels services tiers payants pouvons-nous utiliser (prestataire de paiement, hébergement, envoi d'e-mails, chatbot, mesure d'audience) ? Y a-t-il un budget mensuel à ne pas dépasser, ou des fournisseurs que vous excluez ?

## 2. Arborescence, en-tête et menu (p. 3-4, 24)

**7.** Le cahier décrit deux menus différents : un menu de navigation « Accueil, Catégories… » dans l'en-tête (p. 4), et un menu burger qui ne contient que les liens de compte et les liens légaux (p. 24).
> *Proposition :* un seul menu burger qui regroupe la navigation (Accueil, catégories), les liens de compte et les liens légaux. Cela vous convient-il ?

**8.** Le menu de l'utilisateur connecté (p. 24) propose « Mes paramètres » et « Mes commandes », mais pas d'accès direct aux abonnements, alors que leur gestion est une fonction centrale du compte (p. 15-16).
> *Proposition :* ajouter une entrée « Mes abonnements » dans ce menu. Êtes-vous d'accord ?

**9.** La page « À propos de Sentivo » figure dans le menu (p. 24) sans être décrite. Que doit-elle contenir, et qui en fournit le contenu (textes, photos, chiffres clés) ?

**10.** Le plan du site prévoit une entrée « Catégories » (p. 3), mais aucune page ne liste toutes les catégories en dehors de la grille de l'accueil.
> *Proposition :* considérer la grille de l'accueil comme la liste des catégories, sans page dédiée. Cela vous convient-il ?

## 3. Accueil (p. 5-6)

**11.** Qui fournira les images et les textes du carrousel et du texte fixe de l'accueil (p. 5) ? À quelle fréquence prévoyez-vous de les changer ?

**12.** Le carrousel doit-il défiler automatiquement ?
> *Proposition :* s'il défile automatiquement, nous ajoutons un bouton pause et un arrêt au survol, comme l'exige la norme d'accessibilité WCAG 2.1 que vous demandez (p. 25). Êtes-vous d'accord ?

**13.** Combien de produits au maximum souhaitez-vous afficher dans « Les Top Produits du moment » (p. 5) ?

## 4. Catalogue et page catégorie (p. 6-7)

**14.** Le cahier se contredit sur la notion de stock : il prévoit une mention « Stock épuisé » sur la page catégorie (p. 6), un tri par « état du stock » (p. 9) et des alertes de rupture (ticket 45), tout en indiquant qu'il n'y a « pas de gestion de stock » pour du SaaS (p. 8).
> *Proposition :* remplacer le stock par un statut de service à trois valeurs, « Disponible », « En maintenance » et « Indisponible », géré depuis le back-office. Ce statut remplace la mention « Stock épuisé » et sert au tri, aux filtres et aux alertes. Êtes-vous d'accord ?

**15.** Une offre peut avoir plusieurs modèles tarifaires (mensuel, annuel, par utilisateur, par appareil). Quel prix afficher sous le nom du produit dans les listes ?
> *Proposition :* afficher un prix d'appel « à partir de X € HT / utilisateur / mois », calculé sur la formule la moins chère. Cela vous convient-il ?

**16.** Combien de produits comptera une catégorie en moyenne au lancement ? Le cahier impose une pagination sur toutes les listes (p. 24) : si une catégorie compte moins d'une vingtaine de produits, la pagination ne s'affichera simplement pas.

## 5. Fiche produit (p. 7-8)

**17.** Pour chaque offre, quels sont les modèles tarifaires exacts : facturation mensuelle ou annuelle, prix par utilisateur, par appareil ou par paliers ? Y a-t-il un engagement minimum ou un nombre minimum de licences ? Une grille tarifaire, même provisoire, nous serait très utile.

**18.** Les options d'abonnement doivent être « personnalisables pour chaque entreprise » (p. 8). Jusqu'où va cette personnalisation sur le site (nombre de licences, modules complémentaires, niveau de support) ? À partir de quel seuil un client doit-il passer par un devis avec vos commerciaux ?

**19.** Vos clients étant des entreprises, les prix doivent-ils être affichés HT ?
> *Proposition :* prix affichés HT sur tout le site, avec le détail de la TVA dans le panier et sur la facture. Êtes-vous d'accord ?

**20.** Quelles « caractéristiques techniques » faut-il afficher sur la fiche produit (p. 7) ? Ces caractéristiques servant aussi de filtre de recherche (p. 9), elles doivent former une liste fermée (par exemple : compatibilités, intégrations, niveau de support, SLA). Pouvez-vous nous transmettre cette liste ?

**21.** La fiche produit affiche 6 services similaires tirés de la même catégorie (p. 8). Que faire lorsque la catégorie en contient moins de 6 ?
> *Proposition :* compléter avec des services d'autres catégories, en privilégiant les services disponibles. Cela vous convient-il ?

**22.** Le bouton « ESSAYER MAINTENANT » (p. 8) suppose une offre d'essai. Quelles offres sont concernées ? Pour chacune : quelle durée, la carte bancaire est-elle demandée à l'inscription, et à la fin de l'essai le passage au payant est-il automatique ou le client doit-il souscrire lui-même ?

**23.** Qui décide qu'un service passe en « Service momentanément indisponible » (p. 8), et à quelle occasion (maintenance planifiée, incident, fin de commercialisation) ? Ce statut bloque-t-il uniquement les nouvelles souscriptions, ou a-t-il aussi un impact sur les clients déjà abonnés (notification, prolongation) ?

**24.** Qui fournira les descriptions, captures d'écran et schémas des produits (p. 7) ? Seront-ils disponibles dans toutes les langues du site ?

## 6. Recherche (p. 8-10)

**25.** Les règles de correspondance (p. 9) placent les résultats « à une lettre près » avant ceux qui « commencent par » le texte recherché. Un utilisateur qui tape « EDR » verrait alors « XDR » avant « EDR Advanced ».
> *Proposition :* l'ordre suivant : correspondance exacte, puis « commence par », puis « contient », puis tolérance aux fautes de frappe. Êtes-vous d'accord ?

**26.** Les résultats doivent apparaître en moins de 100 ms (p. 10). Cet objectif porte-t-il sur le temps de réponse du serveur ou sur l'affichage complet à l'écran, qui dépend aussi du réseau et de l'appareil de l'utilisateur ?
> *Proposition :* 100 ms pour la réponse du serveur sur 95 % des requêtes, mesurés sur un catalogue de la taille annoncée en Q16. Cela vous convient-il ?

**27.** Le filtre prix minimum / maximum (p. 9) compare des offres aux modèles tarifaires différents (mensuel, annuel, par utilisateur, par appareil).
> *Proposition :* filtrer sur un prix ramené à un mois et à un utilisateur, le même que le prix d'appel proposé en Q15. Cela vous convient-il ?

**28.** La recherche doit-elle fonctionner dans toutes les langues du site, c'est-à-dire sur les titres et descriptions traduits ?

## 7. Panier (p. 10-11)

**29.** Le panier est accessible sans compte (p. 10).
> *Proposition :* conserver le panier d'un visiteur non connecté pendant 30 jours sur son appareil, puis le fusionner avec celui de son compte lorsqu'il se connecte. Cela vous convient-il ?

**30.** Le total du panier « tient compte des promotions éventuelles » (p. 10) et le ticket 55 prévoit des codes de réduction. Ces promotions sont-elles nécessaires dès la première version ?
> *Proposition :* reporter les codes promo en V2, la V1 appliquant uniquement les prix du catalogue et, le cas échéant, une remise sur l'engagement annuel. Êtes-vous d'accord ?

**31.** Un client peut-il souscrire plusieurs fois au même service, par exemple pour deux filiales ou deux sites distincts, ou doit-il augmenter le nombre de licences de son abonnement existant ?

## 8. Checkout et paiement (p. 11-12)

**32.** Le checkout autorise l'achat en invité, tout en obligeant le client à créer un compte ensuite pour gérer ses abonnements (p. 11). Pour un abonnement, l'achat sans compte crée donc une étape supplémentaire.
> *Proposition :* rendre le compte obligatoire, avec une inscription rapide intégrée au checkout (nom, e-mail, mot de passe) pour ne pas freiner l'achat. Êtes-vous d'accord ?

**33.** Quelles informations sur l'entreprise faut-il recueillir au checkout ?
> *Proposition :* raison sociale, numéro SIREN et numéro de TVA intracommunautaire. Le SIREN devient une mention obligatoire des factures électroniques entre entreprises, et le numéro de TVA est indispensable pour les clients européens hors de France. Cela vous convient-il ?

**34.** Le formulaire parle d'adresse de « facturation / livraison » (p. 11), et le carnet d'adresses évoque une livraison « si des produits physiques sont proposés » (p. 16). Prévoyez-vous de vendre des produits physiques (boîtiers, matériel) ?
> *Proposition :* si ce n'est pas le cas, ne demander qu'une adresse de facturation. Êtes-vous d'accord ?

**35.** Le numéro de mobile est demandé « pour d'éventuelles notifications » (p. 12). Comment sera-t-il utilisé concrètement (SMS d'alerte, appel du support) ?
> *Proposition :* le rendre facultatif tant qu'aucun usage n'est défini, conformément au principe de minimisation des données du RGPD. Êtes-vous d'accord ?

**36.** Le cahier demande de saisir et d'enregistrer le numéro de carte et le CVV sur le site (p. 12 et 16). Stocker ces données nous rendrait responsables d'une conformité PCI-DSS complète, et le CVV ne peut de toute façon jamais être conservé.
> *Proposition :* la saisie de la carte se fait dans un module sécurisé du prestataire de paiement, qui conserve la carte à notre place. Nous ne stockons qu'une référence et les 4 derniers chiffres, ce qui suffit pour les cartes enregistrées et l'historique. Êtes-vous d'accord ? Faut-il aussi accepter d'autres moyens de paiement : prélèvement SEPA, virement, paiement sur bon de commande ?

**37.** Le cahier cite Stripe ou PayPal (p. 12). Avez-vous déjà un contrat avec un prestataire de paiement, ou une préférence ?
> *Proposition :* Stripe, qui gère nativement les abonnements, les cartes enregistrées, le prélèvement SEPA et l'authentification forte exigée en Europe. Cela vous convient-il ?

**38.** La « page de confirmation » du cahier (p. 12) est en réalité le récapitulatif affiché avant le paiement. Aucune page n'est décrite après le paiement. Que doit-elle afficher : remerciement, numéro de commande, facture, et surtout comment le client accède-t-il au service acheté (création de son espace, envoi des licences, accès à la console) ?

## 9. Inscription et connexion (p. 13-15)

**39.** Le cahier impose de confirmer son e-mail avant de pouvoir se connecter (p. 14). Appliquée au checkout, cette règle oblige le client à quitter le tunnel d'achat pour ouvrir sa messagerie.
> *Proposition :* vérifier l'e-mail par un code à 6 chiffres saisi directement dans le checkout, sans quitter la page. Cela vous convient-il ?

**40.** Le cahier prévoit la double authentification pour les administrateurs seulement (p. 20). Vos clients étant des entreprises qui achètent des solutions de sécurité, faut-il la proposer aussi sur les comptes clients ?
> *Proposition :* double authentification facultative par application (TOTP) pour les clients, qu'un administrateur d'entreprise peut rendre obligatoire pour ses utilisateurs. Êtes-vous d'accord ?

**41.** Quelle durée de session souhaitez-vous, et combien de temps l'option « Se souvenir de moi » (p. 15) doit-elle maintenir la connexion ?
> *Proposition :* déconnexion après 30 minutes d'inactivité, et 30 jours avec « Se souvenir de moi ». Cela vous convient-il ?

**42.** Le message « mot de passe incorrect » (p. 14) indique qu'un compte existe pour l'e-mail saisi. Un attaquant peut ainsi tester une liste d'e-mails et identifier vos clients.
> *Proposition :* un message unique « E-mail ou mot de passe incorrect », accompagné du lien « Mot de passe oublié ». Le message invitant à confirmer son e-mail ne s'affiche qu'après un mot de passe correct. Êtes-vous d'accord ?

## 10. Compte et abonnements (p. 15-17)

**43.** Un compte représente-t-il une personne ou une entreprise ? Dans le second cas, plusieurs collaborateurs d'une même entreprise peuvent-ils accéder au compte, avec quels rôles (par exemple : administrateur qui achète et gère les abonnements, comptable qui consulte les factures, utilisateur en lecture seule) ?

**44.** Le cahier décrit un renouvellement manuel, où le client « prolonge la durée » de son abonnement (p. 16), mais le ticket 41 parle d'automatisation du renouvellement.
> *Proposition :* renouvellement automatique à chaque échéance, avec rappel par e-mail avant les échéances annuelles, et possibilité pour le client de désactiver le renouvellement. Êtes-vous d'accord ?

**45.** Le cahier ne prévoit que le passage à une offre supérieure (p. 16).
> *Proposition :* passage à une offre supérieure immédiat, avec facturation au prorata ; passage à une offre inférieure ou réduction du nombre de licences à la prochaine échéance. Cela vous convient-il ?

**46.** La résiliation prend effet à la fin de la période en cours (p. 16). Prévoyez-vous des cas de remboursement (résiliation dans les premiers jours, incident de service, geste commercial) ? Qui décide d'un remboursement ?

**47.** Que se passe-t-il quand le prélèvement d'un renouvellement échoue ?
> *Proposition :* 3 nouvelles tentatives sur 14 jours avec un e-mail au client à chaque échec, puis suspension du service, et résiliation après 30 jours sans régularisation. Cela vous convient-il ?

**48.** Le client doit-il pouvoir supprimer son compte lui-même ?
> *Proposition :* suppression à la demande depuis le compte, une fois les abonnements terminés. Les données personnelles sont alors effacées ou anonymisées, mais les factures sont conservées 10 ans comme l'exige la loi. Êtes-vous d'accord ?

## 11. Historique des commandes et factures (p. 17-18)

**49.** Combien de commandes un client passe-t-il en moyenne par an ? L'historique prévoit un regroupement par année, des filtres et une barre de recherche (p. 17). Pour quelques commandes par an, une liste simple avec un filtre par année suffirait.

**50.** Comment produisez-vous vos factures aujourd'hui (logiciel, ERP), et faut-il reprendre votre numérotation existante ? Avec la réforme de la facturation électronique, les factures entre entreprises doivent transiter par une plateforme agréée : laquelle utilisez-vous ou prévoyez-vous ?

**51.** Chaque renouvellement d'abonnement doit-il générer une nouvelle facture, visible dans l'historique et envoyée par e-mail ?
> *Proposition :* oui, une facture par échéance, rattachée à l'abonnement d'origine. Êtes-vous d'accord ?

**52.** Comment gérez-vous les remboursements aujourd'hui ? Une facture émise ne pouvant pas être modifiée, chaque remboursement doit donner lieu à un avoir : qui l'émet, et doit-il apparaître dans l'historique du client ?

## 12. Contact et chatbot (p. 18-19)

**53.** La page de contact s'intitule « Outils » (p. 18). Ce nom a-t-il une raison particulière, ou pouvons-nous la renommer « Contact » ou « Aide » ? Le bouton « Contact Me » qui ouvre le chatbot doit-il être présent sur toutes les pages, ou uniquement sur celle-ci ?

**54.** Le chatbot doit-il être une FAQ guidée (questions et réponses prédéfinies) ou une IA générative ? Une IA générative implique un fournisseur externe, qui traite potentiellement les données hors de l'Union européenne, et un coût à l'usage.
> *Proposition :* une FAQ guidée en V1, alimentée depuis le back-office, avec transfert vers le support. Une IA pourra être étudiée en V2. Êtes-vous d'accord ?

**55.** Le transfert vers un humain (p. 19) doit-il ouvrir un chat en direct avec un agent, ce qui suppose une équipe disponible sur des horaires définis, ou créer une demande traitée par le support ?
> *Proposition :* création d'une demande dans le back-office, avec réponse par e-mail. Cela vous convient-il ?

**56.** Qui rédigera les réponses de la FAQ et les tiendra à jour ?

**57.** Quel délai de réponse du support pouvons-nous annoncer sur le site après l'envoi d'un message (par exemple : sous 24 heures ouvrées) ? Ce délai varie-t-il selon le niveau de support de l'offre souscrite ?

## 13. Back-office (p. 19-20)

**58.** Le cahier ne mentionne qu'un profil « administrateur » (p. 19). Quels métiers utiliseront le back-office (administration, support, commerce, comptabilité, marketing) ? Chacun doit-il avoir des droits limités à son activité ?

**59.** Quelles ressources faut-il pouvoir gérer depuis le back-office ? Nous avons identifié : produits, catégories, contenus de l'accueil, commandes, clients, abonnements, messages de contact, FAQ du chatbot et comptes administrateurs. Manque-t-il quelque chose, ou un élément peut-il attendre une version ultérieure ?

**60.** Quelles actions vos équipes doivent-elles pouvoir effectuer sur une commande ou un abonnement : annulation, remboursement, renvoi de la facture, modification du nombre de licences, prolongation à titre commercial ?

**61.** Que doit représenter précisément « l'histogramme multi-couches du total des ventes par catégorie en fonction des paniers moyens » (p. 20) ?
> *Proposition :* un histogramme empilé du chiffre d'affaires par jour, une couleur par catégorie, accompagné du panier moyen de chaque catégorie. Cela correspond-il à votre besoin ?

**62.** Les montants du tableau de bord doivent-ils être affichés HT ou TTC ?
> *Proposition :* HT, comme dans votre comptabilité. Êtes-vous d'accord ?

**63.** Le tableau de bord décrit des indicateurs de commerce classique. Pour une activité d'abonnement, des indicateurs spécifiques vous seraient-ils utiles : revenu mensuel récurrent, nombre de nouveaux abonnements, taux de résiliation, taux de conversion des essais gratuits ?

**64.** Vos équipes doivent-elles pouvoir exporter des données du back-office (commandes, clients, ventes) au format CSV ou Excel, par exemple pour la comptabilité ?

**65.** Le back-office exige la double authentification (p. 20). Quel moyen souhaitez-vous ?
> *Proposition :* application d'authentification (TOTP) ou clé de sécurité physique. Nous déconseillons le SMS, vulnérable au détournement de numéro. Êtes-vous d'accord ?

**66.** Le nombre d'éléments par page doit être réglable depuis le back-office (p. 24). Ce réglage est-il réellement nécessaire ?
> *Proposition :* un nombre par défaut adapté à chaque écran, et un seul réglage global dans le back-office. Cela vous convient-il ?

## 14. Application mobile (p. 3, 25)

**67.** Le cahier décrit l'application tantôt comme un « miroir de la version mobile web » (p. 3), tantôt comme une application native avec notifications push et mode hors ligne (p. 25). Une application miroir doublerait le développement, les tests et la publication sur les stores sans apporter de fonction nouvelle à vos clients.
> *Proposition :* en V1, un site mobile-first installable sur l'écran d'accueil (PWA), qui permet déjà les notifications. L'application native est reportée en V2, une fois ses usages propres définis. Êtes-vous d'accord ?

*Les questions 68 à 72 servent à préparer cette V2.*

**68.** L'application devra-t-elle être disponible sur iOS, sur Android, ou sur les deux ? Disposez-vous de statistiques sur les appareils de vos clients ?

**69.** Quelles fonctions l'application native devra-t-elle apporter en plus du site mobile ? Est-ce plutôt un outil de suivi pour vos clients (abonnements, factures, alertes) qu'un canal de vente ?

**70.** L'achat se fera-t-il dans l'application ? Si oui, il faudra vérifier si les règles d'Apple et de Google sur les paiements intégrés s'appliquent à la vente de vos services.

**71.** Quels événements doivent déclencher une notification push (renouvellement à venir, échec de paiement, fin d'essai, maintenance d'un service) ?

**72.** Quelles fonctions doivent rester accessibles sans connexion (consultation des abonnements, des factures déjà téléchargées) ?

## 15. Exigences transverses (p. 24-25)

**73.** Le site doit être multilingue, y compris pour des langues écrites de droite à gauche comme l'arabe ou l'hébreu (p. 24). Quelles langues sont nécessaires au lancement ? Le back-office peut être uniquement en anglais (p. 24) : cela convient-il aux équipes qui l'utiliseront ?
> *Proposition :* français et anglais en V1, avec une architecture prête pour l'écriture de droite à gauche. L'arabe et l'hébreu seront ajoutés lorsqu'un marché le justifiera. Êtes-vous d'accord ?

**74.** Qui fournira les traductions (équipe interne, agence, traduction automatique relue) ?

**75.** Vous demandez le respect des normes WCAG 2.1 (p. 25). Quel niveau visez-vous ?
> *Proposition :* niveau AA, qui est la référence du RGAA en France et de la norme européenne. Êtes-vous d'accord ?

**76.** Le design system doit être aligné avec votre charte graphique (p. 24). Pouvez-vous nous la transmettre (logo, couleurs, typographies) ? Disposez-vous déjà de maquettes ou d'une bibliothèque de composants ?

**77.** Quel taux de disponibilité attendez-vous pour le site (par exemple 99,9 %, soit environ 9 heures d'interruption par an) ? Des créneaux de maintenance sont-ils acceptables, et à quel moment ?

## 16. Légal et RGPD

**78.** Sentivo dispose-t-elle d'un délégué à la protection des données (DPO) ou d'un référent RGPD, qui validera le registre des traitements de la plateforme ?

**79.** Qui rédigera les CGV, les CGU, les mentions légales et la politique de confidentialité ? Nous intégrerons ces contenus, mais leur rédaction relève de votre service juridique.

**80.** Le ticket 35 prévoit un suivi des utilisateurs à des fins statistiques. Avez-vous un outil de mesure d'audience imposé ?
> *Proposition :* un outil configuré pour être exempté de consentement selon les critères de la CNIL (par exemple Matomo), ce qui évite un bandeau de cookies. Cela vous convient-il ?

**81.** Prévoyez-vous d'envoyer une newsletter ou des e-mails de prospection aux clients du site ? Si oui, nous prévoirons le recueil des préférences et le lien de désinscription.

**82.** Avez-vous déjà défini des durées de conservation pour les données clients, les comptes inactifs et les messages de contact ? À défaut, nous vous proposerons des durées alignées sur les recommandations de la CNIL.

**83.** En tant que fournisseur de services de sécurité managés, Sentivo est probablement concernée par la directive NIS2. Avez-vous des exigences internes que la plateforme devra respecter (certification ISO 27001, tests d'intrusion avant mise en ligne, politique de journalisation) ?

## 17. Technique et exploitation (p. 25)

**84.** Vous souhaitez valider nos choix techniques pour garantir la « compatibilité avec votre infrastructure » (p. 25). Pouvez-vous nous la décrire : fournisseur cloud ou hébergeur, authentification unique (SSO) utilisée par vos équipes, langages et outils internes ?

**85.** Avez-vous des contraintes d'hébergement : données hébergées dans l'Union européenne, fournisseur cloud imposé, qualification SecNumCloud ?

**86.** Quels outils existants la plateforme doit-elle alimenter ou interroger : CRM, ERP, logiciel de comptabilité, console de vos produits (pour créer automatiquement l'espace d'un nouveau client) ?

**87.** Qui exploitera et maintiendra la plateforme après la livraison : votre équipe interne, ou un contrat de maintenance avec nous ?

**88.** Nous prévoyons un environnement de préproduction, accessible à vos équipes, pour tester chaque livraison avant sa mise en ligne. Qui devra y avoir accès ?

## 18. Organisation

**89.** Qui sera notre interlocuteur principal chez Sentivo, et qui valide les livrables ? À quelle fréquence pouvez-vous participer à une démonstration (par exemple, une revue toutes les deux semaines) ?

**90.** Comment souhaitez-vous organiser la recette : qui teste chez Sentivo, sur quel environnement, et selon quels critères une fonctionnalité est-elle considérée comme acceptée ?
