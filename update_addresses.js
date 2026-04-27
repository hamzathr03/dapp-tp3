const fs = require('fs');
const path = require('path');

const addresses = {
  'Exercice1.js': '0x455CD3A9bA4498166d5423a9Cf674195e10f8420',
  'Exercice2.js': '0xA877bC49772C7889C0980Fc3b9Fa7fEa7494a47B',
  'Exercice3.js': '0x1b3eBbE335C23aB6c6A2C0d0851aA5c6DDb1b9c5',
  'Exercice4.js': '0xE7422d348C6c350586f5411df9F586257f0259dE',
  'Exercice5.js': '0x8508Cea69EA237F6f33Bcb76d8934012a17AD48B',
  'Exercice6.js': '0x4EDF007AbaAbD89E6ca41C93fEDaE085BA69ae92',
  'Exercice7.js': '0xc744034d9EFd57C1632218694F1e932cB8797e80',
  'Exercice8.js': '0x956008cD4E70a7130933576623424eC4E7829f51',
};

const pagesDir = path.join(__dirname, 'src', 'pages');

Object.entries(addresses).forEach(([file, address]) => {
  const filePath = path.join(pagesDir, file);
  if (!fs.existsSync(filePath)) {
    console.log('Pas trouve: ' + file);
    return;
  }
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/const CONTRACT_ADDRESS = ".*?";/, 'const CONTRACT_ADDRESS = "' + address + '";');
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('OK: ' + file);
});

// Copy new JSON files to src/contracts
const buildDir = path.join(__dirname, 'build', 'contracts');
const srcContractsDir = path.join(__dirname, 'src', 'contracts');
const contracts = ['Somme','Conversion','GestionChaines','Signe','Parite','Tableaux','Rectangle','Payment'];
contracts.forEach(name => {
  const src = path.join(buildDir, name + '.json');
  const dst = path.join(srcContractsDir, name + '.json');
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
    console.log('Copied: ' + name + '.json');
  }
});

console.log('Kaml! Dir: npm start');
