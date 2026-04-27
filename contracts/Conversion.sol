// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Conversion {
    event ConversionEffectuee(address indexed par, string typeConversion, uint montantEntree, uint montantSortie);

    function etherEnWei(uint montantEther) public returns (uint) {
        uint resultat = montantEther * 1 ether;
        emit ConversionEffectuee(msg.sender, "EtherEnWei", montantEther, resultat);
        return resultat;
    }

    function weiEnEther(uint montantWei) public returns (uint) {
        uint resultat = montantWei / 1 ether;
        emit ConversionEffectuee(msg.sender, "WeiEnEther", montantWei, resultat);
        return resultat;
    }
}
