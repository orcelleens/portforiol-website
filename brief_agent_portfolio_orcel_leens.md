# Cahier des charges --- Portfolio personnel d'Orcel Leens

> **Document destiné à un agent IA de développement.**\
> Objectif : concevoir et coder un portfolio personnel professionnel,
> rapide, responsive et prêt à être déployé sur Vercel.\
> **Règle importante :** construire le site et le tester localement,
> mais ne jamais le publier ni le déployer sans confirmation explicite
> d'Orcel.

------------------------------------------------------------------------

## 1. Mission

Créer un site portfolio **one-page**, en français, pour **Orcel Leens**,
qui présente clairement :

-   son profil de développeur et créateur de produits numériques ;
-   ses compétences en développement web, SaaS, Shopify, intégrations et
    automatisation n8n ;
-   ses projets concrets ;
-   sa certification React Foundations for Next.js de Vercel ;
-   un moyen simple de le contacter pour des opportunités
    professionnelles ou des collaborations.

Le site doit inspirer confiance sans prétendre qu'Orcel possède une
expérience professionnelle, des clients, des résultats ou des
certifications qui ne sont pas vérifiés.

Le portfolio doit être assez convaincant pour être partagé à un
recruteur, à un employeur ou à un client potentiel, tout en restant
honnête sur le statut de chaque projet.

## 2. Informations confirmées

  -------------------------------------------------------------------------------------------------------------------------------------------------------------
  Champ                               Valeur
  ----------------------------------- -------------------------------------------------------------------------------------------------------------------------
  Nom à afficher                      **Orcel Leens**

  Courriel public                     **orcelleens@gmail.com**

  Localisation                        **Québec, Canada**

  Langue principale                   Français

  Déploiement prévu                   Vercel

  Certification                       React Foundations for Next.js

  Organisme                           Vercel

  ID de certification                 `react-foundations`

  Date d'émission fournie             Décembre 2026

  Expiration                          Aucune date d'expiration fournie

  URL de vérification                 https://nextjs.org/learn/certificate?course=react-foundations&user=166823&certId=react-foundations-166823-1783715836011
  -------------------------------------------------------------------------------------------------------------------------------------------------------------

**Vérification de la date :** la date d'émission fournie est décembre
2026. Vérifier les métadonnées de la page officielle avant de l'afficher
comme date définitive. En cas de doute, afficher le titre, l'organisme
et le lien de vérification sans afficher de date.

Ne pas afficher l'âge, l'adresse personnelle, l'école, les horaires de
travail ou toute autre information privée.

## 3. Positionnement et ton

### Positionnement recommandé

**Développeur web · Créateur de produits numériques**

Proposition de texte d'introduction :

> Je conçois et développe des applications web et des produits
> numériques, de l'idée à une première version fonctionnelle. J'aime
> transformer des problèmes concrets en expériences simples, en
> combinant développement web, intégrations API et outils d'intelligence
> artificielle.

Cette formulation est une proposition éditoriale : tu peux l'améliorer,
mais conserve un ton naturel, concret et crédible.

### Ton rédactionnel

-   Professionnel, clair, direct et humain.
-   Français québécois naturel, sans expressions trop familières.
-   Phrases courtes et orientées vers ce qui a été construit.
-   Éviter les superlatifs vagues : « expert », « révolutionnaire », «
    numéro un », « maîtrise parfaite ».
-   Préférer des formulations concrètes : « J'ai conçu... », « J'ai
    développé... », « Le projet explore... ».
-   Ne pas présenter l'utilisateur comme une agence ou une grande
    entreprise.

## 4. Direction artistique

Créer un design sobre, distinctif et soigné, inspiré des portfolios
modernes de développeurs indépendants.

### Principes visuels

-   Mise en page minimaliste, avec une hiérarchie typographique forte.
-   Fond clair ou très sombre, mais conserver un contraste élevé.
-   Une seule couleur d'accent principale, utilisée avec retenue.
-   Beaucoup d'espace négatif et des alignements précis.
-   Cartes de projets cohérentes, avec des visuels suffisamment grands.
-   Micro-interactions discrètes : transitions, survols, apparition
    légère au défilement.
-   Pas d'effets tape-à-l'œil, de dégradés omniprésents, de
    glassmorphism excessif ou d'animations qui ralentissent la lecture.
-   Le site doit avoir une personnalité visuelle, pas ressembler à un
    template générique.

### Référence visuelle

Référence fournie par l'utilisateur :\
https://martozxv.github.io/

Si cette référence est accessible, l'inspecter pour comprendre sa
composition, sa densité, sa typographie et sa présentation des projets.
Ne pas la copier à l'identique. Si elle n'est pas accessible, continuer
avec les principes ci-dessus et ne pas prétendre l'avoir consultée.

### Visuels des applications

-   Utiliser **Flowcase comme référence visuelle principale** pour le
    style des captures et mockups d'applications.
-   Réutiliser les véritables captures d'écran disponibles dans les
    dépôts ou les fichiers du projet.
-   Pour les autres projets, ne pas fabriquer de fausses interfaces en
    les présentant comme des captures réelles.
-   Si une capture réelle n'est pas disponible, utiliser une composition
    graphique abstraite ou un aperçu typographique clairement
    illustratif.
-   Ne pas utiliser de logos de clients, de témoignages ou de photos de
    personnes sans autorisation.

## 5. Structure du site

Construire une seule page avec navigation par ancres.

### A. Barre de navigation

-   Nom ou monogramme « OL ».
-   Liens : À propos, Projets, Compétences, Contact.
-   Bouton ou lien « Me contacter ».
-   Navigation compacte sur mobile.
-   La navigation doit rester simple et ne pas prendre trop de place.

### B. Hero --- première impression

Afficher immédiatement :

**Orcel Leens**\
**Développeur web · Créateur de produits numériques**

Texte suggéré :

> Je transforme des idées en applications web concrètes. Je construis
> des produits numériques en combinant développement, intégrations et
> automatisation.

Appels à l'action : - **Voir mes projets** → ancre vers les projets. -
**Me contacter** → `mailto:orcelleens@gmail.com`.

Ajouter une petite indication de localisation : « Québec, Canada ».

Ne pas ajouter de statistiques inventées, de compteurs, de logos de
clients ou de badges de disponibilité non confirmés.

### C. À propos

Présenter brièvement l'approche de travail :

-   comprendre le problème avant de choisir la technologie ;
-   structurer une solution ;
-   développer une première version utilisable ;
-   connecter les services et API nécessaires ;
-   tester, améliorer et documenter.

Ne pas inventer d'années d'expérience, d'études terminées, de parcours
professionnel ou d'emploi en développement.

### D. Services / ce que je peux construire

Présenter trois domaines, avec des descriptions prudentes et concrètes.

1.  **Applications web et SaaS**\
    Interfaces web, fonctionnalités applicatives, authentification,
    bases de données et intégrations API.

2.  **Personnalisation Shopify**\
    Thèmes Shopify, sections Liquid et expériences de boutique
    personnalisées. Présenter cette compétence comme une capacité de
    développement, pas comme une liste de clients.

3.  **Automatisation et workflows n8n**\
    Conception de workflows, connexion de services et automatisation de
    tâches répétitives. Ne pas inventer de déploiements clients, de
    gains de temps ou de résultats chiffrés. Si aucune démonstration
    n'est encore publiable, décrire cette compétence sobrement ou la
    placer dans la section Compétences plutôt que de la vendre comme un
    service déjà éprouvé.

### E. Projets

Afficher quatre projets principaux : **TrendBites, SpecWatch, Flowcase
et Hydra**.

Chaque carte de projet doit contenir : - nom ; - catégorie ; -
description courte orientée vers le problème et la solution ; - rôle ou
contribution, sans inventer de taille d'équipe ; - technologies
pertinentes ; - statut honnête ; - visuel réel ou illustration
explicitement illustrative ; - lien uniquement si une URL publique
existe et a été vérifiée.

#### Projet 1 --- TrendBites

**Catégorie :** SaaS / FoodTech

**Description recommandée :**

> TrendBites est un produit qui relie des recettes populaires sur TikTok
> et YouTube aux promotions des circulaires d'épicerie, selon le code
> postal. L'objectif est d'aider les utilisateurs à découvrir quoi
> cuisiner en tenant compte des rabais disponibles près de chez eux.

**Fonctionnalités et éléments à mentionner uniquement s'ils sont
présents dans la version consultable :** - recherche ou découverte de
recettes ; - association entre recettes et produits en promotion ; -
prise en compte du code postal ; - planificateur hebdomadaire « Ma
Semaine ».

**Technologies documentées dans le projet :** React, Vite, TypeScript,
Supabase, Clerk, APIs, Apify, YouTube Data API, Flipp, Polar, PostHog et
Vercel.

**Statut :** produit développé avec une présence web publique. Vérifier
chaque fonctionnalité sur le site ou dans le code avant de la présenter
comme pleinement disponible.

**Site :** https://trendbites.org

**Ne jamais affirmer que TrendBites propose :** - un calcul garanti du
coût par portion ; - une gestion de budget ; - des filtres d'allergies
; - un menu généré automatiquement ; - une application mobile native.

Ne pas présenter une fonctionnalité prévue ou expérimentale comme étant
déjà livrée.

#### Projet 2 --- SpecWatch

**Catégorie :** Développement SaaS / Outils développeurs

**Description recommandée :**

> SpecWatch explore une solution de surveillance des changements dans
> les spécifications et documentations d'API. Le projet vise à repérer
> les modifications, à les organiser et à faciliter leur suivi.

**Éléments techniques documentés :** - application web avec Next.js et
TypeScript ; - stockage et gestion de données avec Supabase ; -
authentification Clerk ; - traitement et classification de changements
; - notifications envisagées ou documentées par courriel et Slack ; -
intégration de services IA.

**Statut :** projet avec dépôt public et démonstration en ligne repérée.
Vérifier la démonstration et les fonctionnalités actuelles avant de les
décrire comme opérationnelles.

**Dépôt :** https://github.com/orcelleens/specwatch\
**Démo :** https://specwatch-taupe.vercel.app

Ne pas annoncer une fiabilité, une couverture ou des performances non
mesurées.

#### Projet 3 --- Flowcase

**Catégorie :** Outil SaaS / Démonstration interactive

**Description recommandée :**

> Flowcase explore la transformation de démonstrations vidéo de produits
> en expériences interactives. L'idée est de permettre de guider un
> visiteur dans un parcours produit à l'aide de points interactifs et
> d'étapes.

**Éléments documentés dans le projet :** - tableau de bord ; - éditeur
de démonstrations ; - hotspots ou points interactifs ; - liens
partageables ; - statistiques de consultation décrites dans le projet.

**Technologies documentées :** Next.js, TypeScript, Tailwind CSS,
PostgreSQL et Drizzle ORM.

**Statut :** prototype / projet en développement. Ne pas le présenter
comme un produit commercial largement utilisé.

**Dépôt :** https://github.com/orcelleens/flowcase

Utiliser les captures réelles de Flowcase disponibles dans les fichiers
comme référence visuelle principale pour les aperçus d'applications.
Vérifier les captures avant intégration.

#### Projet 4 --- Hydra

**Catégorie :** Shopify / E-commerce / Thème personnalisé

**Description recommandée :**

> Hydra est un projet de personnalisation d'un thème Shopify pour une
> boutique spécialisée dans les cartes à collectionner. Le travail porte
> sur la structure du thème et l'adaptation de l'expérience de boutique.

**Éléments à vérifier dans le dépôt avant de les mentionner :** -
sections et templates Liquid personnalisés ; - métachamps Shopify ; -
présentation des produits et de leurs états ; - aperçu du thème.

**Technologies :** Shopify, Liquid, HTML, CSS et JavaScript selon les
fichiers réellement utilisés.

**Statut :** développement et tests sur une boutique de développement,
pas une boutique client en production.

**Dépôt :** https://github.com/orcelleens/hydra

**Confidentialité :** demander l'autorisation du propriétaire de la
boutique avant de publier des captures, le nom de la boutique, des
informations internes ou des visuels reconnaissables. Si l'autorisation
n'est pas confirmée, anonymiser le projet et utiliser des visuels
neutres.

### F. Compétences

Présenter les compétences par catégories, sans transformer la section en
longue liste de mots-clés.

**Développement frontend** - React - Next.js - Vite - TypeScript -
JavaScript - HTML - CSS - Tailwind CSS

**Backend et données** - Supabase - PostgreSQL - Drizzle ORM -
Authentification avec Clerk - Gestion des données et politiques d'accès,
lorsque vérifiées dans les projets

**Intégrations et automatisation** - Intégration d'API - Apify - YouTube
Data API - Flipp - Création de workflows avec n8n - Connexion de
services et automatisation de processus

**E-commerce** - Shopify - Liquid - Personnalisation de thèmes et
sections

**IA et outils de développement** - Intégration de services
d'intelligence artificielle - Conception de prompts et workflows
assistés par IA - Git et GitHub - Vercel - Tests, lint et intégration
continue lorsque présents dans les dépôts

N'afficher que les technologies réellement utilisées ou étudiées par
l'utilisateur. Distinguer visuellement les compétences pratiquées des
outils simplement explorés si nécessaire.

### G. Outils

Une petite section facultative peut présenter les outils utilisés dans
le processus de création : GitHub, VS Code, Vercel, Supabase, Shopify,
n8n, Claude et Gemini.

Ne pas faire croire qu'un outil est une compétence à lui seul. Les
outils doivent soutenir la présentation des réalisations, pas remplacer
les preuves.

### H. Certification

Créer une carte discrète et vérifiable :

**React Foundations for Next.js**\
Délivrée par **Vercel**\
ID : `react-foundations`

Lien :
https://nextjs.org/learn/certificate?course=react-foundations&user=166823&certId=react-foundations-166823-1783715836011

La date fournie est décembre 2026. Vérifier la date sur la page
officielle avant de l'afficher. Ne pas inventer de date d'expiration.

Ne pas appeler les cours suivis ou les formations personnelles des
certifications si aucun diplôme officiel n'est fourni.

### I. Contact

Titre suggéré : **Un projet en tête ? Parlons-en.**

Texte suggéré :

> Pour discuter d'un projet web, d'une collaboration ou d'une
> opportunité, tu peux m'écrire directement.

Bouton principal : - « Envoyer un courriel » →
`mailto:orcelleens@gmail.com?subject=Contact%20depuis%20ton%20portfolio`

Afficher : - orcelleens@gmail.com - Québec, Canada

N'ajouter aucun lien LinkedIn, Instagram, Facebook ou autre réseau sans
URL exacte fournie ou vérifiée. Ne pas promettre une réponse sous 24 h
ou 48 h.

### J. Pied de page

-   © année courante, Orcel Leens.
-   Liens de navigation essentiels.
-   Courriel.
-   Pas de mentions légales inventées ni de logos tiers non autorisés.

------------------------------------------------------------------------

## 6. Exigences techniques

### Stack

Avant de choisir ou de modifier la stack, inspecter le dépôt et
respecter la structure existante si elle est saine.

Préférence : - React / Next.js selon le projet existant ; - TypeScript
; - CSS moderne ou Tailwind CSS selon la stack ; - déploiement
compatible Vercel.

Ne pas réécrire inutilement un projet déjà initialisé.

### Architecture

-   Une page principale claire.
-   Composants réutilisables pour navigation, projets, compétences,
    certification et contact.
-   Données de projets séparées du JSX si cela simplifie la maintenance.
-   Code lisible, typé et organisé.
-   Pas de backend : le portfolio est statique.
-   Pas de formulaire qui prétend envoyer des données sans backend.
-   Utiliser `mailto:` pour le contact.
-   Éviter les dépendances lourdes inutiles.

### Responsive

Le site doit fonctionner à partir de **360 px** de largeur jusqu'aux
grands écrans.

Tester au minimum : - 360 px ; - 390 px ; - 768 px ; - 1024 px ; - 1440
px.

Sur mobile : - pas de débordement horizontal ; - titres lisibles ; -
cartes empilées proprement ; - boutons faciles à toucher ; - navigation
utilisable ; - images optimisées et cadrées correctement.

### Accessibilité

-   HTML sémantique (`header`, `nav`, `main`, `section`, `footer`).
-   Un seul `h1`, puis une hiérarchie logique de titres.
-   Contrastes suffisants.
-   Textes alternatifs pertinents pour les images.
-   Navigation clavier fonctionnelle.
-   États de focus visibles.
-   Respect de `prefers-reduced-motion`.
-   Ne pas communiquer une information uniquement par la couleur.

### Performance

-   Images optimisées et de dimensions explicites.
-   Lazy loading pour les images hors écran.
-   Animations légères.
-   Pas de vidéo en lecture automatique.
-   Limiter les scripts et polices externes.
-   Éviter les effets qui dégradent le chargement sur mobile.

### SEO et partage

Ajouter : - titre de page :
`Orcel Leens — Développeur web et créateur de produits numériques` -
méta-description concise en français ; - balises Open Graph (`og:title`,
`og:description`, `og:type`, `og:url` si domaine connu, `og:image`
uniquement si une vraie image existe) ; - favicon ou monogramme simple
; - URL canonique uniquement si le domaine final est confirmé.

Ne pas inventer de domaine personnel. TrendBites n'est pas le domaine du
portfolio.

------------------------------------------------------------------------

## 7. Méthode de travail demandée à l'agent

1.  **Inspecter le dépôt existant** : fichiers, framework, dépendances,
    scripts, assets et configuration Vercel.
2.  **Inspecter les visuels disponibles** : particulièrement les
    captures de Flowcase. Vérifier leur origine et leur pertinence.
3.  **Vérifier les projets** : lire les README et les pages utiles des
    dépôts pour confirmer les descriptions, technologies et statuts.
4.  **Établir une courte liste des éléments non vérifiables** : ne pas
    bloquer le travail pour des détails secondaires ; utiliser une
    formulation prudente.
5.  **Construire le site complet** selon la structure ci-dessus.
6.  **Rédiger et intégrer les textes** en français naturel, sans contenu
    générique ni affirmations inventées.
7.  **Tester** le build, les liens, les ancres, le responsive,
    l'accessibilité de base et la console.
8.  **Corriger les problèmes** découverts.
9.  **Présenter un résumé** des fichiers modifiés, des tests exécutés et
    des éléments nécessitant une validation humaine.

Ne pas demander à l'utilisateur de répéter les informations déjà
fournies. Si un renseignement vraiment essentiel manque, poser une seule
question précise. Sinon, prendre une décision raisonnable et signaler
l'hypothèse.

## 8. Contraintes strictes de véracité et de confidentialité

Ne jamais : - inventer des clients, témoignages, recommandations, prix,
revenus, utilisateurs ou statistiques ; - inventer des diplômes ou
certifications ; - prétendre qu'un prototype est en production ; -
annoncer des fonctionnalités non vérifiées comme livrées ; - publier des
données privées, secrets, clés API, identifiants ou fichiers `.env` ; -
publier des captures Hydra identifiables sans autorisation ; - inventer
des liens sociaux ou des URLs ; - ajouter une promesse de disponibilité
ou de délai de réponse non confirmée ; - déployer, publier, acheter un
domaine ou modifier des comptes sans accord explicite.

Si un projet est en développement, le dire simplement. Une présentation
honnête et bien conçue est préférable à une présentation exagérée.

## 9. Critères d'acceptation

Le travail est terminé lorsque :

-   [ ] Le portfolio est une page complète en français.
-   [ ] Le nom affiché est « Orcel Leens ».
-   [ ] Le courriel `orcelleens@gmail.com` fonctionne via `mailto:`.
-   [ ] La localisation affichée est « Québec, Canada ».
-   [ ] Les quatre projets principaux sont présentés avec leur statut
    exact.
-   [ ] Les descriptions de TrendBites respectent les fonctionnalités
    interdites de la section 5.
-   [ ] Flowcase sert de référence visuelle pour les captures
    d'applications, sans fausses captures.
-   [ ] Hydra ne révèle aucune information identifiable sans
    autorisation.
-   [ ] Les compétences incluent la création de workflows n8n.
-   [ ] La certification Vercel possède un lien de vérification
    fonctionnel.
-   [ ] Aucun faux témoignage, chiffre, client ou résultat n'est
    affiché.
-   [ ] Le site est utilisable à 360 px et sur ordinateur.
-   [ ] Les liens, ancres et boutons fonctionnent.
-   [ ] Le build de production réussit.
-   [ ] Les métadonnées SEO et Open Graph sont présentes.
-   [ ] Aucune clé, donnée privée ou configuration sensible n'est
    exposée.
-   [ ] Aucun déploiement ou publication n'a été effectué sans
    confirmation explicite.

## 10. Livraison attendue

À la fin, fournir à Orcel :

1.  Le site complet dans le dépôt existant.
2.  Un résumé simple de la structure et des choix de design.
3.  La liste des tests effectués et leurs résultats.
4.  La liste des contenus ou visuels qui demandent une validation.
5.  Les instructions pour lancer le site localement.
6.  Une indication claire : **non déployé**, en attente d'une
    autorisation explicite.

**Priorité absolue :** produire un portfolio visuellement soigné,
rapide, crédible et prêt à être présenté --- sans sacrifier l'exactitude
des informations.
