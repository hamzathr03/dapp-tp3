import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Web3 from "web3";
import BlockchainInfo from "../components/BlockchainInfo";
import GestionChainesABI from "../contracts/GestionChaines.json";

const CONTRACT_ADDRESS = "0x1b3eBbE335C23aB6c6A2C0d0851aA5c6DDb1b9c5";

const Exercice3 = ({ metaAccount }) => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [result, setResult] = useState("");
  const [lastTx, setLastTx] = useState(null);
  const [events, setEvents] = useState([]);
  const [chaine1, setChaine1] = useState("");
  const [chaine2, setChaine2] = useState("");

  useEffect(() => {
    const init = async () => {
      try {
        let w3 = metaAccount && window.ethereum ? new Web3(window.ethereum) : new Web3("http://127.0.0.1:8545");
        setWeb3(w3);
        const accounts = await w3.eth.getAccounts();
        setAccount(metaAccount || accounts[0]);
        setContract(new w3.eth.Contract(GestionChainesABI.abi, CONTRACT_ADDRESS));
      } catch (err) { console.error(err); }
    };
    init();
  }, [metaAccount]);

  const handleSet = async () => {
    try {
      const tx = await contract.methods.setMessage(chaine1).send({ from: account });
      setLastTx({ ...tx, functionName: "setMessage" });
      const logs = tx.events?.MessageModifie;
      if (logs) {
        const { ancienMessage, nouveauMessage } = logs.returnValues;
        setEvents(prev => [...prev, `🔔 MessageModifie: "${ancienMessage}" → "${nouveauMessage}"`]);
      }
      setResult(`✅ Message défini : "${chaine1}"`);
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleGet = async () => {
    try {
      const res = await contract.methods.getMessage().call();
      setResult(`getMessage() = "${res}"`);
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleLongueur = async () => {
    try {
      const res = await contract.methods.longueur(chaine1).call();
      setResult(`longueur("${chaine1}") = ${res}`);
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleConcatener = async () => {
    try {
      const tx = await contract.methods.concatener(chaine1, chaine2).send({ from: account });
      setLastTx({ ...tx, functionName: "concatener" });
      const logs = tx.events?.ChainesConcatenees;
      if (logs) {
        const { resultat } = logs.returnValues;
        setResult(`concatener = "${resultat}"`);
        setEvents(prev => [...prev, `🔔 ChainesConcatenees: "${chaine1}" + "${chaine2}" = "${resultat}"`]);
      }
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleComparer = async () => {
    try {
      const tx = await contract.methods.comparer(chaine1, chaine2).send({ from: account });
      setLastTx({ ...tx, functionName: "comparer" });
      const logs = tx.events?.ChainesComparees;
      if (logs) {
        const { sontIdentiques } = logs.returnValues;
        setResult(`"${chaine1}" et "${chaine2}" sont ${sontIdentiques ? '"IDENTIQUES"' : '"DIFFERENTES"'}`);
        setEvents(prev => [...prev, `🔔 ChainesComparees: identiques=${sontIdentiques}`]);
      }
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleConcatenerAvec = async () => {
    try {
      const tx = await contract.methods.concatenerAvec(chaine2).send({ from: account });
      setLastTx({ ...tx, functionName: "concatenerAvec" });
      setResult(`concatenerAvec("${chaine2}") effectuée`);
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}><h1 style={styles.title}>Exercice 3: Traitement des chaines de caractères</h1></div>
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
          <button style={styles.btn} onClick={handleConcatenerAvec}>ConcatenerAvec</button>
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
  eventsBox: { marginTop: "1rem", padding: "1rem", background: "#1a1a2e", borderRadius: "8px" },
  eventsTitle: { color: "#a8dadc", marginBottom: "0.5rem", fontSize: "1rem" },
  eventItem: { color: "#fff", fontSize: "0.85rem", margin: "0.3rem 0", fontFamily: "monospace" },
  summaryLink: { display: "inline-block", marginTop: "1rem", color: "#1a73e8", textDecoration: "underline" },
};

export default Exercice3;
