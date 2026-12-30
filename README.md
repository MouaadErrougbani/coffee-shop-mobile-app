<div align="center">

# ☕ Coffee Shop — Application Mobile E-Commerce

**Une application mobile moderne de commande de café et grains de café, développée avec React Native, Expo et TypeScript, connectée à une API REST externe (`/CoffeeShopService/wisd/`).**

[![React Native](https://img.shields.io/badge/React%20Native-0.76.6-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-52.0-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3.1-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![SVG](https://img.shields.io/badge/React%20Native%20SVG-15.8-FFB13B?style=for-the-badge&logo=svg&logoColor=white)](https://github.com/software-mansion/react-native-svg)
[![Jest](https://img.shields.io/badge/Jest-Expo%2052-C21325?style=for-the-badge&logo=jest&logoColor=white)](https://jestjs.io/)
[![REST API](https://img.shields.io/badge/API%20REST-CoffeeShopService-D17842?style=for-the-badge)](#endpoints-de-lapi-rest)

</div>

---

## Présentation

**Coffee Shop** est une application mobile multiplateforme (Android, iOS, Web via Expo) conçue autour d'un thème sombre élégant inspiré de l'univers du café (`#0C0F14`, `#252A32`, accent `#D17842`). Elle permet à un utilisateur de créer un compte, parcourir un catalogue de cafés filtré par origine, consulter les fiches détaillées avec sélection de taille (**S / M / L**), gérer ses favoris, ajuster son panier avec calcul dynamique du prix, simuler un paiement et suivre l'historique de ses commandes.

> [!NOTE]
> **Périmètre du dépôt :** ce workspace contient uniquement le client mobile **React Native / Expo / TypeScript** situé dans [`Project-React-Native-main/`](./Project-React-Native-main). Le code source du serveur backend **Java / JAX-RS** ainsi que les scripts **MySQL** ne sont pas présents dans ce dépôt ; la section [Endpoints de l'API REST](#endpoints-de-lapi-rest) recense fidèlement l'ensemble des routes consommées par les services du frontend.

---

## Aperçu / Démonstration

<div align="center">

<video src="./assets/demo.mp4" controls width="320">
  Votre navigateur ne supporte pas la lecture vidéo.
</video>

</div>

---

## Fonctionnalités implémentées

### Application mobile (Frontend — `Project-React-Native-main/`)

- **Authentification & gestion de compte** (`loginScreen.tsx`, `signupScreen.tsx`, `contextUser.tsx`)
  - Connexion par email et mot de passe avec validation du format d'email et vérification distante (`GET /user/exists`).
  - Inscription complète : nom, prénom, email, mot de passe (6 caractères minimum), téléphone et adresse optionnels, choix du rôle (`Switch` Admin) et sélection d'une photo de profil encodée en **Base64** via `react-native-image-picker`.
  - Gestion de l'état de session utilisateur via `ContextUserProvider`.
- **Catalogue interactif** (`cataloge.tsx`, `cardView.tsx`, `catigorai.tsx`, `contextProduit.tsx`)
  - Chargement dynamique des produits depuis l'API REST.
  - Filtrage horizontal dynamique par **origine** (listes déduites automatiquement des produits récupérés + filtre `All`).
  - Section dédiée **« Coffee beans »** pour les produits de type `bean`.
  - Cartes produit affichant l'image (Base64 depuis l'API ou image locale par défaut), la note étoilée, le nom, le sous-titre, le prix et un bouton d'ajout rapide au panier (`+`).
  - Barre de recherche visuelle intégrée (`recherche.tsx`).
- **Fiche produit détaillée** (`ditails.tsx`, `sectionTop.tsx`, `sectionBas.tsx`, `cardInfo.tsx`)
  - Image grand format, note, nombre d'achats (`nbPay`), état de torréfaction (`stateCook`), description complète et icônes contextuelles (*Coffee / Milk* ou *Bean / Origine*).
  - Sélection de la taille (**S**, **M**, **L**) avec recalcul instantané du prix (`S` : ×1, `M` : ×1.25, `L` : ×1.40).
  - Ajout au panier avec la taille choisie et ajout/retrait des favoris depuis l'icône cœur.
- **Panier & calcul dynamique** (`cart.tsx`, `contextCart.tsx`, `contextQuantite.tsx`)
  - Récupération du panier de l'utilisateur et des quantités associées par ID.
  - Ajustement indépendant des quantités **Small**, **Medium** et **Large** (entre 0 et 10) avec tarification proportionnelle.
  - Suppression individuelle d'un article, affichage d'un état panier vide et calcul en temps réel du montant total (`Total Price`).
- **Favoris** (`favorites.tsx`, `contextFavorite.tsx`)
  - Consultation de la liste des cafés favoris de l'utilisateur avec image, note et description.
  - Suppression rapide d'un produit depuis la liste des favoris.
- **Paiement (simulation UI)** (`payment.tsx`)
  - Présentation d'une carte bancaire visuelle et sélection d'un moyen de paiement parmi **Wallet**, **Google Pay**, **Apple Pay** et **Amazon Pay** (icônes SVG dédiées).
  - Validation du paiement : ajout dans l'historique local et vidage du panier côté API (`DELETE /card/deleteAll`).
- **Historique des commandes** (`history.tsx`, `contextHistory.tsx`)
  - Regroupement des commandes par date (`Order Date`) avec total par date (`Total Amount`).
  - Détail de chaque article commandé ventilé par taille (**S**, **M**, **L**) : prix unitaire, quantité et sous-total.
- **Interface & Design System** (`styles/`, `components/componentsGlobale/`, `app/assets/icons/`)
  - Thème sombre unifié via `Colors` et `useThemeColors` (`#0C0F14` fond, `#252A32` surfaces, `#D17842` accent orange, `#DC3535` favoris).
  - **24 icônes SVG vectorielles** importées directement en composants React grâce à `react-native-svg-transformer` (`.svgrrc` + `metro.config.js`).
  - Composants réutilisables : `Header`, `BottomNavigationBar`, `BigButton`, `Smalbutton`, `CardInfo`, `Cook`, `GetIcon`, `IconAndValeur`, `TextIconValeur`, `InputField`, `ProduitComponent`.
  - Jeu de 20 produits d'exemple locaux disponible en secours dans `app/services/produit.ts`.

### Fonctionnalités présentes partiellement / en cours d'intégration

Pour une transparence totale sur l'état du code :

- **Écran d'ajout de produit (`AddProduct.tsx`)** : formulaire complet (champs texte, `Picker` pour type et état de torréfaction, sélection d'image avec `expo-image-picker`), actuellement non branché dans la navigation principale et relié à la fonction locale `addProduct` de `app/data.tsx` plutôt qu'à `ProduitService.ajouterProduit`.
- **Barre de recherche (`recherche.tsx`)** : UI présente et fonction `rechercherProduitParNom` prête dans `contextProduit.tsx`, mais non encore connectée à l'événement `onChangeText`.
- **Historique des commandes (`contextHistory.tsx`)** : le chargement appelle actuellement `userId = 1` en dur, et l'enregistrement après paiement est local (pas encore persisté via un endpoint `POST`).
- **Authentification alternative (`contextAuth.tsx`)** : contexte simulé conservé dans le dépôt mais non utilisé par `app/index.tsx`. Le `Switch` Admin de `loginScreen.tsx` n'est pas encore utilisé pour restreindre des routes.
- **Redux (`app/store/store.ts`)** : les paquets `redux`, `react-redux` et `redux-thunk` sont présents dans `package.json`, mais le store est vide — l'application repose entièrement sur **React Context API**.

### Backend API & Base de données (externes)

- Les services REST attendus à `/CoffeeShopService/wisd/` (proxy de développement configuré vers `http://localhost:8080` dans `setupProxy.js`) ainsi que le schéma MySQL **ne figurent pas dans ce dépôt**.
- Les modèles TypeScript (`app/styles/types.ts`) reflètent les entités manipulées côté serveur : `Produit`, `User`, `Cart`, `Quantite`, `Favorite` et `History`.

---

## Architecture technique & Stack technologique

### Stack réellement présente dans le projet

| Catégorie | Technologies & versions (`package.json`) |
| :--- | :--- |
| **Framework mobile** | React Native `0.76.6`, Expo `~52.0.25` (`newArchEnabled: true`) |
| **Langage** | TypeScript `^5.3.3` (`strict: true`, alias `@/*`) |
| **Interface & React** | React `18.3.1`, React Native Web `~0.19.13`, `react-native-elements` `^3.4.3`, `@react-native-picker/picker` `2.9.0`, `@react-native-community/checkbox` `^0.5.17` |
| **Navigation** | `expo-router` `~4.0.17` (`typedRoutes: true`), `@react-navigation/native` `^7.0.14`, `@react-navigation/stack` `^7.1.1`, `@react-navigation/native-stack` `^7.2.0`, `@react-navigation/bottom-tabs` `^7.2.0`, `react-native-gesture-handler`, `react-native-screens`, `react-native-safe-area-context` |
| **Gestion d'état** | React Context API (6 providers imbriqués dans `app/index.tsx`) ; `redux` / `react-redux` / `redux-thunk` installés mais non exploités |
| **Icônes & SVG** | `react-native-svg` `^15.8.0`, `react-native-svg-transformer` `^1.5.0`, `@expo/vector-icons` `^14.0.2`, `react-native-vector-icons` `^10.2.0` |
| **Médias & binaire** | `expo-image-picker` `~16.0.5`, `react-native-image-picker` `^8.0.0`, `buffer` `^6.0.3` (encodage Base64 / `Uint8Array`) |
| **Communication réseau** | API `fetch` native (clients orientés classe/méthode statique dans `app/services/`), `http-proxy-middleware` `^3.0.3` (`setupProxy.js`) |
| **Tests & lint** | Jest `^29.2.1`, `jest-expo` `~52.0.3`, `expo lint` |

### Architecture applicative

```mermaid
flowchart LR
    UI["Écrans React Native\n(app/screens/)"] --> Comp["Composants réutilisables\n(app/components/)"]
    UI --> Ctx["React Context API\n(User, Produit, Quantite,\nCart, Favorite, History)"]
    Ctx --> Svc["Clients REST (fetch)\n(app/services/*.ts)"]
    Svc --> Proxy["Dev Proxy / URL ngrok\nsetupProxy.js → :8080"]
    Proxy --> API["API REST externe\n/CoffeeShopService/wisd/"]
```

### Structure des dossiers

```text
Coffee Shop/
├── README.md
└── Project-React-Native-main/
    ├── app.json                       # Configuration Expo (CoffeShope, portrait, typedRoutes)
    ├── package.json                   # Dépendances et scripts npm/expo
    ├── tsconfig.json                  # Configuration TypeScript stricte + alias @/*
    ├── metro.config.js                # Configuration Metro pour react-native-svg-transformer
    ├── setupProxy.js                  # Proxy HTTP (/CoffeeShopService → http://localhost:8080)
    ├── .svgrrc                        # Remplacement dynamique des couleurs SVG (props.fill)
    ├── declarations.d.ts              # Typage des imports *.svg
    └── app/
        ├── _layout.tsx                # Layout racine expo-router
        ├── index.tsx                  # Point d'entrée principal & arbre des 6 providers
        ├── data.tsx                   # Fonctions utilitaires locales en mémoire
        ├── assets/
        │   ├── icons/                 # 24 icônes SVG personnalisées (paiement, navigation, café)
        │   └── images/                # Logo et image de café par défaut
        ├── components/
        │   ├── InputField.tsx
        │   ├── componentsCataloge/    # cardView.tsx, catigorai.tsx, recherche.tsx
        │   ├── componentsDitaille/    # sectionTop.tsx, sectionBas.tsx
        │   └── componentsGlobale/     # header, bottomNavigationBar, cardInfo, gitIcont, boutons...
        ├── contexts/                  # contextUser, contextProduit, contextQuantite,
        │                              # contextCart, contextFavorite, contextHistory, contextAuth
        ├── hooks/                     # useThemeColors.ts, useCustomNavigation.ts
        ├── navigation/                # myStack.tsx, home.tsx, App.tsx
        ├── screens/                   # loginScreen, signupScreen, cataloge, ditails,
        │                              # cart, favorites, history, payment, AddProduct
        ├── services/                  # Clients REST : produit, user, cart, favorite, history, quantite
        ├── store/                     # store.ts (vide actuellement)
        └── styles/                    # colors.ts, Sizes.ts, types.ts
```

---

## Endpoints de l'API REST

Les endpoints ci-dessous sont ceux **effectivement appelés** par les fichiers de `Project-React-Native-main/app/services/` et `contextQuantite.tsx`.

- **URL de base configurée** (`app/services/produit.ts`, constante `local`) :
  `https://<VOTRE_SERVEUR>/CoffeeShopService/wisd/`
- **Proxy de développement Web** (`setupProxy.js`) :
  `/CoffeeShopService` → `http://localhost:8080`

> Les noms de chemins ci-dessous respectent exactement la graphie présente dans le code source (`card`, `favorate`, `wisd`).

### Produits (`/produit`)

| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/produit/columns` | Récupère la liste des noms de colonnes |
| `GET` | `/produit/produits` | Récupère tous les produits du catalogue |
| `GET` | `/produit/{id}` | Récupère un produit par son identifiant |
| `POST` | `/produit/add` | Ajoute un nouveau produit (body JSON `Produit`) |
| `PUT` | `/produit/update/{id}` | Met à jour un produit existant |
| `DELETE` | `/produit/delete/{id}` | Supprime un produit par son identifiant |

### Utilisateurs (`/user`)

| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/user/user/columns` | Récupère les noms de colonnes *(préfixe `/user` doublé dans `WSUserClient`)* |
| `GET` | `/user` | Liste les utilisateurs |
| `GET` | `/user/{id}` | Récupère un utilisateur par son identifiant |
| `GET` | `/user/exists?email={email}&pwd={pwd}` | Vérifie les identifiants de connexion |
| `POST` | `/user/add` | Crée un nouveau compte utilisateur (body JSON `User`) |
| `PUT` | `/user/update/{id}` | Met à jour les informations d'un utilisateur |
| `DELETE` | `/user/delete/{id}` | Supprime un utilisateur |

### Panier (`/card`)

| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/card/columns` | Récupère les noms de colonnes |
| `GET` | `/card/user/{userId}` | Récupère les articles du panier d'un utilisateur |
| `POST` | `/card/add` | Ajoute un produit (`{ userId, produitId, valS, valM, valL }`) |
| `PUT` | `/card/update` | Met à jour les quantités (`{ userId, produitId, valS, valM, valL }`) |
| `DELETE` | `/card/delete?userId={userId}&produitId={produitId}` | Supprime un article du panier |
| `DELETE` | `/card/deleteAll?userId={userId}&isPay={isPay}` | Vide le panier d'un utilisateur |

### Quantités (`/quantite`)

| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/quantite/columns` | Récupère les noms de colonnes |
| `GET` | `/quantite/{id}` | Récupère le détail `{ id, small, medium, large }` d'une ligne de quantité |

### Favoris (`/favorate`)

| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/favorate/columns` | Récupère les noms de colonnes |
| `GET` | `/favorate/user/{userId}` | Récupère les favoris d'un utilisateur |
| `POST` | `/favorate/add` | Ajoute un favori (`{ userId, produitId }`) |
| `PUT` | `/favorate/update` | Met à jour un favori (`{ userId, produitId }`) |
| `DELETE` | `/favorate/delete?userId={userId}&produitId={produitId}` | Retire un favori |
| `DELETE` | `/favorate/deleteAll?userId={userId}` | Supprime tous les favoris d'un utilisateur |

### Historique (`/history`)

| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/history/columns` | Récupère les noms de colonnes |
| `GET` | `/history/user/{userId}` | Récupère l'historique des commandes d'un utilisateur |
| `DELETE` | `/history/delete?userId={userId}&datePay={ISO}` | Supprime une entrée d'historique |
| `DELETE` | `/history/deleteAll?userId={userId}` | Supprime tout l'historique d'un utilisateur |

---

## Guide d'installation et de lancement

### Prérequis

- **Node.js** (LTS recommandé) et **npm**
- **Expo Go** sur votre smartphone (Android/iOS), ou **Android Studio** (émulateur Android) / **Xcode** (simulateur iOS sur macOS)
- *(Optionnel pour l'environnement complet)* **MySQL** et le serveur **Java / JAX-RS** hébergeant `CoffeeShopService` sur le port `8080` (dépôt backend séparé)

### 1. Base de données MySQL & Backend Java / JAX-RS (externe)

Le code source du backend Java/JAX-RS et le script SQL n'étant pas inclus dans ce dépôt :

1. Démarrez votre instance **MySQL** et importez le schéma du projet backend (`CoffeeShopService`).
2. Démarrez votre serveur d'applications **Java / JAX-RS** afin d'exposer l'API sur :
   ```text
   http://localhost:8080/CoffeeShopService/wisd/
   ```
3. Si vous testez sur un appareil physique avec Expo Go, exposez le port `8080` via votre réseau local (IP LAN) ou un tunnel (ex. `ngrok http 8080`).

### 2. Configurer l'URL de l'API côté mobile

Ouvrez [`Project-React-Native-main/app/services/produit.ts`](./Project-React-Native-main/app/services/produit.ts) et adaptez la constante `local` à votre serveur :

```ts
// Exemple en local (émulateur Android : 10.0.2.2, ou IP locale sur téléphone physique)
export const local = "http://<VOTRE_IP_OU_NGROK>/CoffeeShopService/wisd/";
```

Pour le mode Web avec proxy de développement, ajustez si besoin la cible `target` dans [`Project-React-Native-main/setupProxy.js`](./Project-React-Native-main/setupProxy.js).

### 3. Installer et lancer l'application mobile React Native

```bash
# Se placer dans le dossier de l'application mobile
cd Project-React-Native-main

# Installer les dépendances
npm install

# Démarrer le serveur de développement Expo
npx expo start
```

Options de lancement direct depuis `Project-React-Native-main/` :

```bash
npm run android   # Ouvrir sur un émulateur ou appareil Android
npm run ios       # Ouvrir sur un simulateur iOS (macOS)
npm run web       # Ouvrir dans le navigateur Web
npm run lint      # Vérifier le code avec Expo Lint
npm test          # Lancer Jest (mode watch)
```

---

## Auteur

**Mouaad ER-ROUGBANI**

- GitHub : [github.com/MouaadErrougbani](https://github.com/MouaadErrougbani)
- LinkedIn : [linkedin.com/in/mouaad-er-rougbani](https://www.linkedin.com/in/mouaad-er-rougbani)

---

<div align="center">

*Si ce projet vous intéresse, n'hésitez pas à laisser une étoile ⭐ sur le dépôt !*

</div>
