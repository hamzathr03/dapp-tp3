import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Web3 from "web3";
import BlockchainInfo from "../components/BlockchainInfo";

const CONTRACT_ADDRESS = "0x6fE76903aE1F21eeAAe7Ab3369bAcCbD60A5F044";
const ABI = [
  { "inputs": [{ "internalType": "uint256", "name": "nombre", "type": "uint256" }], "name": "estPair", "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }], "stateMutability": "pure", "type": "function" },
  { "inputs": [{ "internalType": "uint256", "name": "nombre", "type": "uint256" }], "name": "estImpair", "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }], "stateMutability": "pure", "type": "function" }
];

const Exercice5 = () => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [result, setResult] = useState("");
  const [nombre, setNombre] = useState("");
  const [lastTx] = useState(null);

  useEffect(() => {
    const init = async () => {
      const w3 = new Web3("http://127.0.0.1:8545");
      setWeb3(w3);
      if (CONTRACT_ADDRESS) setContract(new w3.eth.Contract(ABI, CONTRACT_ADDRESS));
    };
    init();
  }, []);

  const handleEstPair = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    const res = await contract.methods.estPair(nombre).call();
    setResult(`estPair(${nombre}) = ${res ? "✅ Pair" : "❌ Impair"}`);
  };

  const handleEstImpair = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    const res = await contract.methods.estImpair(nombre).call();
    setResult(`estImpair(${nombre}) = ${res ? "✅ Impair" : "❌ Pair"}`);
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Exercice 5: Tester la parité d'un nombre</h1>
      </div>
      <div style={styles.body}>
        <div style={styles.row}>
          <label style={styles.label}>Nombre :</label>
          <input style={styles.input} type="number" value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Entrez un entier" />
        </div>
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={handleEstPair}>estPair()</button>
          <button style={styles.btn} onClick={handleEstImpair}>estImpair()</button>
        </div>
        {result && <div style={styles.result}>{result}</div>}
        <Link to="/" style={styles.summaryLink}>Sommaire</Link>
      </div>
      <BlockchainInfo web3={web3} contract={contract} contractName="Parite.sol" lastTx={lastTx} />
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", background: "#f5f5f5" },
  header: { background: "#1a1a2e", color: "#fff", padding: "1.5rem", textAlign: "center" },
  title: { fontSize: "1.6rem", margin: 0 },
  body: { padding: "1.5rem 2rem" },
  row: { display: "flex", gap: "1rem", alignItems: "center" },
  label: { fontWeight: "bold", minWidth: "80px" },
  input: { padding: "0.4rem 0.8rem", border: "1px solid #ccc", borderRadius: "4px", fontSize: "0.95rem" },
  btnRow: { display: "flex", gap: "0.8rem", marginTop: "0.8rem" },
  btn: { padding: "0.5rem 1.2rem", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" },
  result: { marginTop: "1rem", padding: "0.8rem 1rem", background: "#e8f5e9", border: "1px solid #4caf50", borderRadius: "4px", fontWeight: "bold" },
  summaryLink: { display: "inline-block", marginTop: "1rem", color: "#1a73e8", textDecoration: "underline" },
};

export default Exercice5;
