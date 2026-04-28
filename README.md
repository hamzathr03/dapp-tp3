# 🔗 dApp TP3 — Blockchain

## Projet de Fin de Module
**Développement d'une dApp pour le TP 3**  
*Solidity, Truffle, ReactJS et MetaMask*

> **Module :** Sécurité et Technologies Blockchain  
> **Filière :** MUS IIIA — S2 — AU : 2025/2026  
> **Professeur :** M. OUALLA

---

## 🗂️ Structure du projet

```
dapp-tp3/
├── contracts/
│   ├── Somme.sol           # Exercice 1 — Somme de deux variables
│   ├── Conversion.sol      # Exercice 2 — Conversion cryptomonnaies
│   ├── GestionChaines.sol  # Exercice 3 — Traitement des chaînes
│   ├── Signe.sol           # Exercice 4 — Signe d'un nombre
│   ├── Parite.sol          # Exercice 5 — Parité d'un nombre
│   ├── Tableaux.sol        # Exercice 6 — Gestion des tableaux
│   ├── Formes.sol          # Exercice 7 — POO Formes géométriques
│   └── Payment.sol         # Exercice 8 — msg.sender et msg.value
├── migrations/
│   ├── 1_initial_migration.js
│   └── 2_deploy_contracts.js
├── src/
│   ├── components/
│   │   └── BlockchainInfo.js   # Composant blockchain info partagé
│   ├── contracts/              # ABIs des contrats compilés
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Exercice1.js ... Exercice8.js
│   ├── App.js                  # Routeur + connexion MetaMask
│   └── index.js
├── screenshots/                # Captures d'écran de l'application
├── truffle-config.js
└── package.json
```

---

## ⚙️ Technologies utilisées

| Technologie | Version | Rôle |
|-------------|---------|------|
| Solidity | ^0.8.0 | Smart contracts avec events |
| Truffle | v5.11.5 | Compilation et déploiement |
| Ganache CLI | v7.9.2 | Blockchain locale (port 8545) |
| ReactJS | v18 | Interface utilisateur |
| Web3.js | v4 | Connexion blockchain |
| MetaMask | Extension | Wallet et transactions |
| React Router | v6 | Navigation |

---

## 🚀 Démarrage rapide

### Prérequis
- Node.js v16+
- Truffle : `npm install -g truffle`
- MetaMask (extension Chrome)

### 1. Lancer Ganache
```bash
npx ganache --deterministic
```

### 2. Compiler et déployer les contrats
```bash
npx truffle compile
npx truffle migrate --reset
```

### 3. Configurer MetaMask
- Réseau : `Ganache`
- URL RPC : `http://127.0.0.1:8545`
- Chain ID : `1337`
- Importer un compte Ganache avec la clé privée

### 4. Lancer le frontend
```bash
npm install
npm start
```
Application disponible sur **http://localhost:3000**

---

## 📋 Les 8 Exercices

| # | Titre | Contrat | Événements |
|---|-------|---------|------------|
| 1 | Somme de deux variables | Somme.sol | NombresModifies, AdditionEffectuee |
| 2 | Conversion des cryptomonnaies | Conversion.sol | ConversionEffectuee |
| 3 | Traitement des chaînes | GestionChaines.sol | MessageModifie, ChainesConcatenees, ChainesComparees |
| 4 | Signe d'un nombre | Signe.sol | SigneVerifie |
| 5 | Parité d'un nombre | Parite.sol | PariteVerifiee |
| 6 | Gestion des tableaux | Tableaux.sol | NombreAjoute, SommeCalculee |
| 7 | Formes géométriques (POO) | Formes.sol | FormDeplacee |
| 8 | msg.sender et msg.value | Payment.sol | PaiementRecu, RetraitEffectue |

---

## 🦊 Fonctionnalités MetaMask

- ✅ Bouton **"Connecter MetaMask"** dans la navbar
- ✅ Affichage de l'adresse du compte connecté
- ✅ Toutes les transactions signées via MetaMask
- ✅ Surveillance des changements de compte
- ✅ Compatible Ganache CLI

---

## 📋 Surveillance des événements

Chaque page affiche une section **"📋 Événements détectés"** qui apparaît automatiquement après chaque transaction et affiche les événements émis par le contrat en temps réel.

---

## 📊 Adresses des contrats déployés

| Contrat | Adresse |
|---------|---------|
| Somme | `0x455CD3A9bA4498166d5423a9Cf674195e10f8420` |
| Conversion | `0xA877bC49772C7889C0980Fc3b9Fa7fEa7494a47B` |
| GestionChaines | `0x1b3eBbE335C23aB6c6A2C0d0851aA5c6DDb1b9c5` |
| Signe | `0xE7422d348C6c350586f5411df9F586257f0259dE` |
| Parite | `0x8508Cea69EA237F6f33Bcb76d8934012a17AD48B` |
| Tableaux | `0x4EDF007AbaAbD89E6ca41C93fEDaE085BA69ae92` |
| Rectangle | `0xc744034d9EFd57C1632218694F1e932cB8797e80` |
| Payment | `0x956008cD4E70a7130933576623424eC4E7829f51` |

---

*Projet réalisé dans le cadre du module Sécurité et Technologies Blockchain — MUS IIIA S2 — AU 2025/2026*
