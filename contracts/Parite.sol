// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Parite {
    event PariteVerifiee(address indexed par, uint nombre, bool estPair);

    function estPair(uint nombre) public returns (bool) {
        bool res = nombre % 2 == 0;
        emit PariteVerifiee(msg.sender, nombre, res);
        return res;
    }

    function estImpair(uint nombre) public returns (bool) {
        bool res = nombre % 2 != 0;
        emit PariteVerifiee(msg.sender, nombre, !res);
        return res;
    }
}
