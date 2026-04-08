// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Signe {
    function estPositif(int nombre) public pure returns (bool) {
        return nombre > 0;
    }

    function estNegatif(int nombre) public pure returns (bool) {
        return nombre < 0;
    }

    function estNul(int nombre) public pure returns (bool) {
        return nombre == 0;
    }
}
