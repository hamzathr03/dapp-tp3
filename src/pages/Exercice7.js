import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Web3 from "web3";
import BlockchainInfo from "../components/BlockchainInfo";
import FormesABI from "../contracts/Rectangle.json";

const CONTRACT_ADDRESS = "0xc744034d9EFd57C1632218694F1e932cB8797e80";

const Exercice7 = ({ metaAccount }) => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [result, setResult] = useState("");
  const [lastTx, setLastTx] = useState(null);
  const [events, setEvents] = useState([]);
  const [dx, setDx] = useState("");
  const [dy, setDy] = useState("");

  useEffect(() => {
    const init = async () => {
      try {
        let w3 = metaAccount && window.ethereum ? new Web3(window.ethereum) : new Web3("http://127.0.0.1:8545");
        setWeb3(w3);
        const accounts = await w3.eth.getAccounts();
        setAccount(metaAccount || accounts[0]);
        setContract(new w3.eth.Contract(FormesABI.abi, CONTRACT_ADDRESS));
      } catch (err) { console.error(err); }
    };
    init();
  }, [metaAccount]);

  const handleAfficheInfos = async () => {
    try {
      const res = await contract.methods.afficheInfos().call();
      setResult(`afficheInfos() = "${res}"`);
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleAfficheXY = async () => {
    try {
      const res = await contract.methods.afficheXY().call();
      setResult(`afficheXY() → x=${res[0]}, y=${res[1]}`);
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleSurface = async () => {
    try {
      const res = await contract.methods.surface().call();
      setResult(`surface() = ${res}`);
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleAfficheLoLa = async () => {
    try {
      const res = await contract.methods.afficheLoLa().call();
      setResult(`afficheLoLa() → longueur=${res[0]}, largeur=${res[1]}`);
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleDeplacer = async () => {
    try {
      const tx = await contract.methods.deplacerForme(dx, dy).send({ from: account });
      setLastTx({ ...tx, functionName: "deplacerForme" });
      const logs = tx.events?.FormDeplacee;
      if (logs) {
        const { ancienX, ancienY, nouveauX, nouveauY } = logs.returnValues;
        setResult(`✅ Forme déplacée: (${ancienX},${ancienY}) → (${nouveauX},${nouveauY})`);
        setEvents(prev => [...prev, `🔔 FormDeplacee: (${ancienX},${ancienY}) → (${nouveauX},${nouveauY})`]);
      }
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}><h1 style={styles.title}>Exercice 7: Programmation Orientée Objet (Formes géométriques)</h1></div>
      <div style={styles.body}>
        <div style={styles.row}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>dx :</label>
            <input style={styles.input} type="number" value={dx} onChange={e => setDx(e.target.value)} placeholder="ex: 5" />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>dy :</label>
            <input style={styles.input} type="number" value={dy} onChange={e => setDy(e.target.value)} placeholder="ex: 3" />
          </div>
        </div>
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={handleAfficheInfos}>afficheInfos()</button>
          <button style={styles.btn} onClick={handleAfficheXY}>afficheXY()</button>
          <button style={styles.btn} onClick={handleSurface}>surface()</button>
          <button style={styles.btn} onClick={handleAfficheLoLa}>afficheLoLa()</button>
          <button style={styles.btn} onClick={handleDeplacer}>deplacerForme(dx, dy)</button>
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
      <BlockchainInfo web3={web3} contract={contract} contractName="Formes.sol" lastTx={lastTx} />
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", background: "#f5f5f5" },
  header: { background: "#1a1a2e", color: "#fff", padding: "1.5rem", textAlign: "center" },
  title: { fontSize: "1.4rem", margin: 0 },
  body: { padding: "1.5rem 2rem" },
  row: { display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" },
  inputGroup: { display: "flex", alignItems: "center", gap: "0.5rem" },
  label: { fontWeight: "bold" },
  input: { padding: "0.4rem 0.8rem", border: "1px solid #ccc", borderRadius: "4px", fontSize: "0.95rem" },
  btnRow: { display: "flex", gap: "0.8rem", marginTop: "0.8rem", flexWrap: "wrap" },
  btn: { padding: "0.5rem 1.2rem", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" },
  result: { marginTop: "1rem", padding: "0.8rem 1rem", background: "#e8f5e9", border: "1px solid #4caf50", borderRadius: "4px", fontWeight: "bold" },
  eventsBox: { marginTop: "1rem", padding: "1rem", background: "#1a1a2e", borderRadius: "8px" },
  eventsTitle: { color: "#a8dadc", marginBottom: "0.5rem", fontSize: "1rem" },
  eventItem: { color: "#fff", fontSize: "0.85rem", margin: "0.3rem 0", fontFamily: "monospace" },
  summaryLink: { display: "inline-block", marginTop: "1rem", color: "#1a73e8", textDecoration: "underline" },
};

export default Exercice7;
