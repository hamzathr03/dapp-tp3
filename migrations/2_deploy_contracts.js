const Somme = artifacts.require("Somme");
const Conversion = artifacts.require("Conversion");
const GestionChaines = artifacts.require("GestionChaines");
const Signe = artifacts.require("Signe");
const Parite = artifacts.require("Parite");
const Tableaux = artifacts.require("Tableaux");
const Rectangle = artifacts.require("Rectangle");
const Payment = artifacts.require("Payment");

module.exports = async function (deployer, network, accounts) {
  await deployer.deploy(Somme);
  await deployer.deploy(Conversion);
  await deployer.deploy(GestionChaines);
  await deployer.deploy(Signe);
  await deployer.deploy(Parite);
  await deployer.deploy(Tableaux);
  await deployer.deploy(Rectangle, 0, 0, 10, 5);
  await deployer.deploy(Payment, accounts[0]);
};
