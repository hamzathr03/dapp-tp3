// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Payment {
    address public recipient;

    event PaiementRecu(address indexed expediteur, uint montant, uint soldeActuel);
    event RetraitEffectue(address indexed destinataire, uint montant);

    constructor(address _recipient) {
        recipient = _recipient;
    }

    function receivePayment() public payable {
        require(msg.value > 0, "Le montant doit etre superieur a 0");
        emit PaiementRecu(msg.sender, msg.value, address(this).balance);
    }

    function withdraw() public {
        require(msg.sender == recipient, "Seul le destinataire peut retirer les fonds");
        uint montant = address(this).balance;
        payable(recipient).transfer(montant);
        emit RetraitEffectue(recipient, montant);
    }

    function getBalance() public view returns (uint) {
        return address(this).balance;
    }

    function getSender() public view returns (address) {
        return msg.sender;
    }
}
