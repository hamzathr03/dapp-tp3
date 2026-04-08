const fs = require(‘fs’);
const path = require(‘path’);

const addresses = {
‘Exercice1.js’: ‘0xF0E51eA4fd08d523dEa50140fd49C7c8E352b309’,
‘Exercice2.js’: ‘0xE8588e453014F838c10961720276dd49916211d1’,
‘Exercice3.js’: ‘0xC1734b27C227B69F4bda5ef02fA95fdd0eB6d1bB’,
‘Exercice4.js’: ‘0xDB743d86b851d47a6C766957FD8b4C59bDF6C1bD’,
‘Exercice5.js’: ‘0x5113A37BaC49015D2D1C35aD25aDb21df520d13a’,
‘Exercice6.js’: ‘0x4C522504E7294540D0032EA313c9DCd24e6d19A0’,
‘Exercice7.js’: ‘0x2c96a1068c26C522D095582EA26B610f010308Ee’,
‘Exercice8.js’: ‘0xF104bC8eaA832681AB6DBCf8Ef79990C47BdD8e3’,
};


const pagesDir = path.join(__dirname,'src','pages');

Object.entries(addresses).forEach(([file, address]) => {
const filePath = path.join(pagesDir, file);
if (!fs.existsSync(filePath)) {
console.log(`❌ Not found: ${file}`);
return;
}
let content = fs.readFileSync(filePath, ‘utf8’);

//Update CONTRACT_ADRESS
content = content.replace(
/const CONTRACT_ADRESS = “.*?”;/,
const CONTRACT_ADDRESS = "${address}";
);

// Update port 7545 → 8545
content = content.replace(/127.0.0.1:7545/g, ‘127.0.0.1:8545’);

fs.writeFileSync(filePath, content, ‘utf8’);
console.log(`✅ Updated ${file} → ${address}`);
});

// Update BlockchainInfo.js port too
const bcFile = path.join(__dirname, ‘src’, ‘components’, ‘BlockchainInfo.js’);
if (fs.existsSync(bcFile)) {
let content = fs.readFileSync(bcFile, ‘utf8’);
content = content.replace(/127.0.0.1:7545/g, ‘127.0.0.1:8545’);
content = content.replace(/HTTP://127.0.0.1:7545/g, ‘HTTP://127.0.0.1:8545’);
fs.writeFileSync(bcFile, content, ‘utf8’);
console.log(‘✅ Updated BlockchainInfo.js port’);
}

// Update web3Utils.js port too
const utilFile = path.join(__dirname, ‘src’, ‘utils’, ‘web3Utils.js’);
if (fs.existsSync(utilFile)) {
let content = fs.readFileSync(utilFile, ‘utf8’);
content = content.replace(/127.0.0.1:7545/g, ‘127.0.0.1:8545’);
fs.writeFileSync(utilFile, content, ‘utf8’);
console.log(‘✅ Updated web3Utils.js port’);
}
