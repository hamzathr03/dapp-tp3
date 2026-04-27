// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Somme {
    uint public nombre1 = 10;
    uint public nombre2 = 20;

    event NombresModifies(address indexed par, uint nouveauNombre1, uint nouveauNombre2);
    event AdditionEffectuee(uint nombre1, uint nombre2, uint resultat);

    function addition1() public returns (uint) {
        uint resultat = nombre1 + nombre2;
        emit AdditionEffectuee(nombre1, nombre2, resultat);
        return resultat;
    }

    function addition2(uint a, uint b) public returns (uint) {
        uint resultat = a + b;
        emit AdditionEffectuee(a, b, resultat);
        return resultat;
    }

    function setNombres(uint _n1, uint _n2) public {
        nombre1 = _n1;
        nombre2 = _n2;
        emit NombresModifies(msg.sender, _n1, _n2);
    }
}
