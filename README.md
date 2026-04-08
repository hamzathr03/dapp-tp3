# 📦 dApp TP3 - Bases du langage Solidity

**Module :** Sécurité et Technologies Blockchain  
**Filière :** MUS IIIA, S2 — AU : 2025/2026  
**Professeur :** M. OUALLA

---

## 🗂️ Structure du projet

```
dapp-tp3/
├── contracts/
│   ├── Somme.sol           # Exercice 1
│   ├── Conversion.sol      # Exercice 2
│   ├── GestionChaines.sol  # Exercice 3
│   ├── Signe.sol           # Exercice 4
│   ├── Parite.sol          # Exercice 5
│   ├── Tableaux.sol        # Exercice 6
│   ├── Formes.sol          # Exercice 7
│   └── Payment.sol         # Exercice 8
├── migrations/
│   ├── 1_initial_migration.js
│   └── 2_deploy_contracts.js
├── src/
│   ├── components/
│   │   └── BlockchainInfo.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Exercice1.js
│   │   ├── Exercice2.js
│   │   ├── Exercice3.js
│   │   ├── Exercice4.js
│   │   ├── Exercice5.js
│   │   ├── Exercice6.js
│   │   ├── Exercice7.js
│   │   └── Exercice8.js
│   ├── utils/
│   │   └── web3Utils.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── public/
│   └── index.html
├── truffle-config.js
└── package.json
```

---

## 🚀 Instructions de démarrage

### 1. Prérequis
- Node.js v16+
- Truffle : `npm install -g truffle`
- Ganache (GUI ou CLI)

### 2. Lancer Ganache
Ouvrir Ganache et créer un Workspace sur le port **7545**.

### 3. Compiler et déployer les contrats
```bash
cd dapp-tp3
truffle compile
truffle migrate --reset
```

### 4. Récupérer les adresses des contrats déployés
Après `truffle migrate`, noter les adresses affichées dans le terminal.  
Exemple :
```
Deploying 'Somme'... 0xABC123...
```

### 5. Mettre à jour les adresses dans le frontend
Dans chaque fichier `src/pages/ExerciceX.js`, remplacer :
```js
const CONTRACT_ADDRESS = ""; // ← coller l'adresse ici
```

### 6. Lancer le frontend
```bash
npm install
npm start
```
L'application sera disponible sur **http://localhost:3000**

---

## 📄 Description des exercices

| Exercice | Contrat | Description |
|----------|---------|-------------|
| 1 | Somme.sol | Somme de deux variables (view + pure) |
| 2 | Conversion.sol | Conversion Ether ↔ Wei |
| 3 | GestionChaines.sol | Manipulation de chaînes de caractères |
| 4 | Signe.sol | Vérifier le signe d'un nombre |
| 5 | Parite.sol | Vérifier la parité d'un nombre |
| 6 | Tableaux.sol | Gestion d'un tableau dynamique |
| 7 | Formes.sol | POO : classe abstraite Forme + Rectangle |
| 8 | Payment.sol | Transactions avec msg.sender et msg.value |

---

## 🛠️ Technologies utilisées
- **Solidity ^0.8.0** — Smart contracts
- **Truffle** — Compilation et déploiement
- **Ganache** — Blockchain locale
- **ReactJS 18** — Interface utilisateur
- **React Router v6** — Navigation
- **Web3.js v4** — Interaction avec la blockchain
