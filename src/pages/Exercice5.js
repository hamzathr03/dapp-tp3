import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Web3 from "web3";
import BlockchainInfo from "../components/BlockchainInfo";
import PariteABI from "../contracts/Parite.json";

const CONTRACT_ADDRESS = "0x8508Cea69EA237F6f33Bcb76d8934012a17AD48B";

const Exercice5 = ({ metaAccount }) => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [result, setResult] = useState("");
  const [lastTx, setLastTx] = useState(null);
  const [events, setEvents] = useState([]);
  const [nombre, setNombre] = useState("");

  useEffect(() => {
    const init = async () => {
      try {
        let w3 = metaAccount && window.ethereum ? new Web3(window.ethereum) : new Web3("http://127.0.0.1:8545");
        setWeb3(w3);
        const accounts = await w3.eth.getAccounts();
        setAccount(metaAccount || accounts[0]);
        setContract(new w3.eth.Contract(PariteABI.abi, CONTRACT_ADDRESS));
      } catch (err) { console.error(err); }
    };
    init();
  }, [metaAccount]);

  const handleEstPair = async () => {
    try {
      const tx = await contract.methods.estPair(nombre).send({ from: account });
      setLastTx({ ...tx, functionName: "estPair" });
      const logs = tx.events?.PariteVerifiee;
      if (logs) {
        const { estPair } = logs.returnValues;
        setResult(`estPair(${nombre}) = ${estPair ? "✅ Pair" : "❌ Impair"}`);
        setEvents(prev => [...prev, `🔔 PariteVerifiee: nombre=${nombre}, pair=${estPair}`]);
      }
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleEstImpair = async () => {
    try {
      const tx = await contract.methods.estImpair(nombre).send({ from: account });
      setLastTx({ ...tx, functionName: "estImpair" });
      const logs = tx.events?.PariteVerifiee;
      if (logs) {
        const { estPair } = logs.returnValues;
        setResult(`estImpair(${nombre}) = ${!estPair ? "✅ Impair" : "❌ Pair"}`);
        setEvents(prev => [...prev, `🔔 PariteVerifiee: nombre=${nombre}, pair=${estPair}`]);
      }
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}><h1 style={styles.title}>Exercice 5: Tester la parité d'un nombre</h1></div>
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
        {events.length > 0 && (
          <div style={styles.eventsBox}>
            <h3 style={styles.eventsTitle}>📋 Événements détectés</h3>
            {events.map((ev, i) => <p key={i} style={styles.eventItem}>{ev}</p>)}
          </div>
        )}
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
  eventsBox: { marginTop: "1rem", padding: "1rem", background: "#1a1a2e", borderRadius: "8px" },
  eventsTitle: { color: "#a8dadc", marginBottom: "0.5rem", fontSize: "1rem" },
  eventItem: { color: "#fff", fontSize: "0.85rem", margin: "0.3rem 0", fontFamily: "monospace" },
  summaryLink: { display: "inline-block", marginTop: "1rem", color: "#1a73e8", textDecoration: "underline" },
};

export default Exercice5;
