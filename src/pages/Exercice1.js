import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Web3 from "web3";
import BlockchainInfo from "../components/BlockchainInfo";
import SommeABI from "../contracts/Somme.json";

const CONTRACT_ADDRESS = "0x455CD3A9bA4498166d5423a9Cf674195e10f8420";

const Exercice1 = ({ metaAccount }) => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [result, setResult] = useState("");
  const [lastTx, setLastTx] = useState(null);
  const [events, setEvents] = useState([]);
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [a, setA] = useState("");
  const [b, setB] = useState("");

  useEffect(() => {
    const init = async () => {
      try {
        let w3;
        if (metaAccount && window.ethereum) {
          w3 = new Web3(window.ethereum);
        } else {
          w3 = new Web3("http://127.0.0.1:8545");
        }
        setWeb3(w3);
        const accounts = await w3.eth.getAccounts();
        setAccount(metaAccount || accounts[0]);
        const c = new w3.eth.Contract(SommeABI.abi, CONTRACT_ADDRESS);
        setContract(c);
      } catch (err) { console.error(err); }
    };
    init();
  }, [metaAccount]);

  const handleAddition1 = async () => {
    try {
      const tx = await contract.methods.addition1().send({ from: account });
      setLastTx({ ...tx, functionName: "addition1" });
      const logs = tx.events?.AdditionEffectuee;
      if (logs) {
        const { nombre1, nombre2, resultat } = logs.returnValues;
        setResult(`addition1() = ${resultat} (${nombre1} + ${nombre2})`);
        setEvents(prev => [...prev, `🔔 AdditionEffectuee: ${nombre1} + ${nombre2} = ${resultat}`]);
      }
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleAddition2 = async () => {
    try {
      const tx = await contract.methods.addition2(a, b).send({ from: account });
      setLastTx({ ...tx, functionName: "addition2" });
      const logs = tx.events?.AdditionEffectuee;
      if (logs) {
        const { resultat } = logs.returnValues;
        setResult(`addition2(${a}, ${b}) = ${resultat}`);
        setEvents(prev => [...prev, `🔔 AdditionEffectuee: ${a} + ${b} = ${resultat}`]);
      }
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleSetNombres = async () => {
    try {
      const tx = await contract.methods.setNombres(n1, n2).send({ from: account });
      setLastTx({ ...tx, functionName: "setNombres" });
      const logs = tx.events?.NombresModifies;
      if (logs) {
        setEvents(prev => [...prev, `🔔 NombresModifies: nombre1=${n1}, nombre2=${n2}`]);
      }
      setResult(`✅ Nombres mis à jour : nombre1=${n1}, nombre2=${n2}`);
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Exercice 1: Somme de deux variables</h1>
      </div>
      <div style={styles.body}>
        <div style={styles.row}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Nombre 1 :</label>
            <input style={styles.input} type="number" value={n1} onChange={e => setN1(e.target.value)} placeholder="Nombre 1" />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Nombre 2 :</label>
            <input style={styles.input} type="number" value={n2} onChange={e => setN2(e.target.value)} placeholder="Nombre 2" />
          </div>
        </div>
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={handleSetNombres}>Set Variables</button>
          <button style={styles.btn} onClick={handleAddition1}>addition1()</button>
        </div>
        <div style={{ ...styles.row, marginTop: "1rem" }}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>a :</label>
            <input style={styles.input} type="number" value={a} onChange={e => setA(e.target.value)} placeholder="a" />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>b :</label>
            <input style={styles.input} type="number" value={b} onChange={e => setB(e.target.value)} placeholder="b" />
          </div>
        </div>
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={handleAddition2}>addition2(a, b)</button>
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
      <BlockchainInfo web3={web3} contract={contract} contractName="Somme.sol" lastTx={lastTx} />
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
  result: { marginTop: "1rem", padding: "0.8rem 1rem", background: "#e8f5e9", border: "1px solid #4caf50", borderRadius: "4px", fontWeight: "bold" },
  eventsBox: { marginTop: "1rem", padding: "1rem", background: "#1a1a2e", borderRadius: "8px" },
  eventsTitle: { color: "#a8dadc", marginBottom: "0.5rem", fontSize: "1rem" },
  eventItem: { color: "#fff", fontSize: "0.85rem", margin: "0.3rem 0", fontFamily: "monospace" },
  summaryLink: { display: "inline-block", marginTop: "1rem", color: "#1a73e8", textDecoration: "underline" },
};

export default Exercice1;
