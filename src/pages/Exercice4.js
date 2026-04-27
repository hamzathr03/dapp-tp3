import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Web3 from "web3";
import BlockchainInfo from "../components/BlockchainInfo";
import SigneABI from "../contracts/Signe.json";

const CONTRACT_ADDRESS = "0xE7422d348C6c350586f5411df9F586257f0259dE";

const Exercice4 = ({ metaAccount }) => {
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
        setContract(new w3.eth.Contract(SigneABI.abi, CONTRACT_ADDRESS));
      } catch (err) { console.error(err); }
    };
    init();
  }, [metaAccount]);

  const handleEstPositif = async () => {
    try {
      const tx = await contract.methods.estPositif(nombre).send({ from: account });
      setLastTx({ ...tx, functionName: "estPositif" });
      const logs = tx.events?.SigneVerifie;
      if (logs) {
        const { signe } = logs.returnValues;
        setResult(`estPositif(${nombre}) = ${signe === "positif" ? "✅ Positif" : "❌ Non positif"}`);
        setEvents(prev => [...prev, `🔔 SigneVerifie: nombre=${nombre}, signe=${signe}`]);
      }
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleEstNegatif = async () => {
    try {
      const tx = await contract.methods.estNegatif(nombre).send({ from: account });
      setLastTx({ ...tx, functionName: "estNegatif" });
      const logs = tx.events?.SigneVerifie;
      if (logs) {
        const { signe } = logs.returnValues;
        setResult(`estNegatif(${nombre}) = ${signe === "negatif" ? "✅ Négatif" : "❌ Non négatif"}`);
        setEvents(prev => [...prev, `🔔 SigneVerifie: nombre=${nombre}, signe=${signe}`]);
      }
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleEstNul = async () => {
    try {
      const tx = await contract.methods.estNul(nombre).send({ from: account });
      setLastTx({ ...tx, functionName: "estNul" });
      const logs = tx.events?.SigneVerifie;
      if (logs) {
        const { signe } = logs.returnValues;
        setResult(`estNul(${nombre}) = ${signe === "nul" ? "✅ Nul" : "❌ Non nul"}`);
        setEvents(prev => [...prev, `🔔 SigneVerifie: nombre=${nombre}, signe=${signe}`]);
      }
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}><h1 style={styles.title}>Exercice 4: Tester le signe d'un nombre</h1></div>
      <div style={styles.body}>
        <div style={styles.row}>
          <label style={styles.label}>Nombre :</label>
          <input style={styles.input} type="number" value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Entrez un entier" />
        </div>
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={handleEstPositif}>estPositif()</button>
          <button style={styles.btn} onClick={handleEstNegatif}>estNegatif()</button>
          <button style={styles.btn} onClick={handleEstNul}>estNul()</button>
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
      <BlockchainInfo web3={web3} contract={contract} contractName="Signe.sol" lastTx={lastTx} />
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

export default Exercice4;
