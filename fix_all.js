const fs = require('fs');
const path = require('path');
const addresses = {
  'Exercice1.js': '0x09eDad3EAed5225C65B88C625eA29287905c3B2b',
  'Exercice2.js': '0x283b18CCa86138921e4DD8D09edD21D22D9FAea8',
  'Exercice3.js': '0x37B48CE2b505887B51B7019F0bdC59F80eAfB2D1',
  'Exercice4.js': '0x6Eb672B80CBfAe8970e12cdB414B15fE9B21227E',
  'Exercice5.js': '0x6fE76903aE1F21eeAAe7Ab3369bAcCbD60A5F044',
  'Exercice6.js': '0xc65cFab5b7d480967479a0D950692D4094c9DE8A',
  'Exercice7.js': '0x30827b83212b4Ddc181501B7eDF4516Bb63564A3',
  'Exercice8.js': '0x4bCe03C1a12B146AB59a25c7a9d0D5C0e54971d8',
};

const pagesDir = path.join(__dirname, 'src', 'pages');
Object.entries(addresses).forEach(([file, address]) => {
  const filePath = path.join(pagesDir, file);
  if (!fs.existsSync(filePath)) {
    console.log(`Pas trouve: ${file}`);
    return;
  }
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/const CONTRACT_ADDRESS = ".*?";/, `const CONTRACT_ADDRESS = "${address}";`);
  content = content.replace(/127\.0\.0\.1:7545/g, '127.0.0.1:8545');
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`OK: ${file} -> ${address}`);
});

// Fix BlockchainInfo port
const bcFile = path.join(__dirname, 'src', 'components', 'BlockchainInfo.js');
if (fs.existsSync(bcFile)) {
  let content = fs.readFileSync(bcFile, 'utf8');
  content = content.replace(/127\.0\.0\.1:7545/g, '127.0.0.1:8545');
  content = content.replace(/HTTP:\/\/127\.0\.0\.1:7545/g, 'HTTP://127.0.0.1:8545');
  fs.writeFileSync(bcFile, content, 'utf8');
  console.log('OK: BlockchainInfo.js port fixed');
}
console.log('\nKaml! Dir: npm start'),