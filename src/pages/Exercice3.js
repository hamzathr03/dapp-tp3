import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Web3 from "web3";
import BlockchainInfo from "../components/BlockchainInfo";

const CONTRACT_ADDRESS = "0x37B48CE2b505887B51B7019F0bdC59F80eAfB2D1"; // Remplir après truffle migrate
const ABI = [
  { "inputs": [], "name": "message", "outputs": [{ "internalType": "string", "name": "", "type": "string" }], "stateMutability": "view", "type": "function" },
  { "inputs": [{ "internalType": "string", "name": "_message", "type": "string" }], "name": "setMessage", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
  { "inputs": [], "name": "getMessage", "outputs": [{ "internalType": "string", "name": "", "type": "string" }], "stateMutability": "view", "type": "function" },
  { "inputs": [{ "internalType": "string", "name": "a", "type": "string" }, { "internalType": "string", "name": "b", "type": "string" }], "name": "concatener", "outputs": [{ "internalType": "string", "name": "", "type": "string" }], "stateMutability": "pure", "type": "function" },
  { "inputs": [{ "internalType": "string", "name": "autre", "type": "string" }], "name": "concatenerAvec", "outputs": [{ "internalType": "string", "name": "", "type": "string" }], "stateMutability": "view", "type": "function" },
  { "inputs": [{ "internalType": "string", "name": "s", "type": "string" }], "name": "longueur", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "pure", "type": "function" },
  { "inputs": [{ "internalType": "string", "name": "a", "type": "string" }, { "internalType": "string", "name": "b", "type": "string" }], "name": "comparer", "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }], "stateMutability": "pure", "type": "function" }
];

const Exercice3 = () => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [result, setResult] = useState("");
  const [lastTx, setLastTx] = useState(null);
  const [chaine1, setChaine1] = useState("");
  const [chaine2, setChaine2] = useState("");

  useEffect(() => {
    const init = async () => {
      const w3 = new Web3("http://127.0.0.1:8545");
      setWeb3(w3);
      const accounts = await w3.eth.getAccounts();
      setAccount(accounts[0]);
      if (CONTRACT_ADDRESS) setContract(new w3.eth.Contract(ABI, CONTRACT_ADDRESS));
    };
    init();
  }, []);

  const handleSet = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    const tx = await contract.methods.setMessage(chaine1).send({ from: account });
    setLastTx({ ...tx, functionName: "setMessage" });
    setResult(`✅ Message défini : "${chaine1}"`);
  };

  const handleGet = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    const res = await contract.methods.getMessage().call();
    setResult(`getMessage() = "${res}"`);
  };

  const handleLongueur = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    const res = await contract.methods.longueur(chaine1).call();
    setResult(`longueur("${chaine1}") = ${res}`);
  };

  const handleConcatener = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    const res = await contract.methods.concatener(chaine1, chaine2).call();
    setResult(`concatener("${chaine1}", "${chaine2}") = "${res}"`);
  };

  const handleComparer = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    const res = await contract.methods.comparer(chaine1, chaine2).call();
    setResult(`Les deux chaines "${chaine1}" et "${chaine2}" sont ${res ? '"IDENTIQUES"' : '"DIFFERENTES"'}.`);
  };

  const handleDecouper = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    const res = await contract.methods.concatenerAvec(chaine2).call();
    setResult(`concatenerAvec("${chaine2}") = "${res}"`);
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Exercice 3: Traitement des chaines de caractères</h1>
      </div>
      <div style={styles.body}>
        <div style={styles.row}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Chaine 1 :</label>
            <input style={styles.input} type="text" value={chaine1} onChange={e => setChaine1(e.target.value)} placeholder="Solidity" />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Chaine 2 :</label>
            <input style={styles.input} type="text" value={chaine2} onChange={e => setChaine2(e.target.value)} placeholder="et ReactJS" />
          </div>
        </div>
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={handleSet}>Set/Get message</button>
          <button style={styles.btn} onClick={handleGet}>Get message</button>
          <button style={styles.btn} onClick={handleLongueur}>Longueur</button>
          <button style={styles.btn} onClick={handleConcatener}>Concaténer</button>
          <button style={styles.btn} onClick={handleComparer}>Comparer</button>
          <button style={styles.btn} onClick={handleDecouper}>ConcatenerAvec</button>
        </div>
        {result && <div style={styles.result}>{result}</div>}
        <Link to="/" style={styles.summaryLink}>Sommaire</Link>
      </div>
      <BlockchainInfo web3={web3} contract={contract} contractName="GestionChaines.sol" lastTx={lastTx} />
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", background: "#f5f5f5" },
  header: { background: "#1a1a2e", color: "#fff", padding: "1.5rem", textAlign: "center" },
  title: { fontSize: "1.6rem", margin: 0 },
  body: { padding: "1.5rem 2rem" },
  row: { display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" },
  inputGroup: { display: "flex", alignItems: "center", gap: "0.5rem" },
  label: { fontWeight: "bold", minWidth: "80px" },
  input: { padding: "0.4rem 0.8rem", border: "1px solid #ccc", borderRadius: "4px", fontSize: "0.95rem" },
  btnRow: { display: "flex", gap: "0.8rem", marginTop: "0.8rem", flexWrap: "wrap" },
  btn: { padding: "0.5rem 1.2rem", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" },
  result: { marginTop: "1rem", padding: "0.8rem 1rem", background: "#fff3cd", border: "1px solid #ffc107", borderRadius: "4px", fontWeight: "bold" },
  summaryLink: { display: "inline-block", marginTop: "1rem", color: "#1a73e8", textDecoration: "underline" },
};

export default Exercice3;
