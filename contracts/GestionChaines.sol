// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract GestionChaines {
    string public message;

    event MessageModifie(address indexed par, string ancienMessage, string nouveauMessage);
    event ChainesConcatenees(string chaine1, string chaine2, string resultat);
    event ChainesComparees(string chaine1, string chaine2, bool sontIdentiques);

    function setMessage(string memory _message) public {
        string memory ancien = message;
        message = _message;
        emit MessageModifie(msg.sender, ancien, _message);
    }

    function getMessage() public view returns (string memory) {
        return message;
    }

    function concatener(string memory a, string memory b) public returns (string memory) {
        string memory res = string(abi.encodePacked(a, b));
        emit ChainesConcatenees(a, b, res);
        return res;
    }

    function concatenerAvec(string memory autre) public returns (string memory) {
        return string(abi.encodePacked(message, autre));
    }

    function longueur(string memory s) public pure returns (uint) {
        return bytes(s).length;
    }

    function comparer(string memory a, string memory b) public returns (bool) {
        bool res = keccak256(bytes(a)) == keccak256(bytes(b));
        emit ChainesComparees(a, b, res);
        return res;
    }
}
