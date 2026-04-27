// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Tableaux {
    uint[] public nombres;

    event NombreAjoute(address indexed par, uint nombre, uint nouvelleLength);
    event SommeCalculee(address indexed par, uint somme, uint nbElements);

    constructor() {
        nombres.push(10);
        nombres.push(20);
        nombres.push(30);
    }

    function ajouterNombre(uint nombre) public {
        nombres.push(nombre);
        emit NombreAjoute(msg.sender, nombre, nombres.length);
    }

    function getElement(uint index) public view returns (uint) {
        require(index < nombres.length, "Index hors limites du tableau");
        return nombres[index];
    }

    function afficheTableau() public view returns (uint[] memory) {
        return nombres;
    }

    function calculerSomme() public returns (uint) {
        uint somme = 0;
        for (uint i = 0; i < nombres.length; i++) {
            somme += nombres[i];
        }
        emit SommeCalculee(msg.sender, somme, nombres.length);
        return somme;
    }

    function getTaille() public view returns (uint) {
        return nombres.length;
    }
}
