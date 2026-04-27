// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Signe {
    event SigneVerifie(address indexed par, int nombre, string signe);

    function estPositif(int nombre) public returns (bool) {
        emit SigneVerifie(msg.sender, nombre, "positif");
        return nombre > 0;
    }

    function estNegatif(int nombre) public returns (bool) {
        emit SigneVerifie(msg.sender, nombre, "negatif");
        return nombre < 0;
    }

    function estNul(int nombre) public returns (bool) {
        emit SigneVerifie(msg.sender, nombre, "nul");
        return nombre == 0;
    }
}
