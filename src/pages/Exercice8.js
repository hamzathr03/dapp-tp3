import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Web3 from "web3";
import BlockchainInfo from "../components/BlockchainInfo";
import PaymentABI from "../contracts/Payment.json";

const CONTRACT_ADDRESS = "0x956008cD4E70a7130933576623424eC4E7829f51";

const Exercice8 = ({ metaAccount }) => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [result, setResult] = useState("");
  const [lastTx, setLastTx] = useState(null);
  const [events, setEvents] = useState([]);
  const [montantEth, setMontantEth] = useState("");

  useEffect(() => {
    const init = async () => {
      try {
        let w3 = metaAccount && window.ethereum ? new Web3(window.ethereum) : new Web3("http://127.0.0.1:8545");
        setWeb3(w3);
        const accounts = await w3.eth.getAccounts();
        setAccount(metaAccount || accounts[0]);
        setContract(new w3.eth.Contract(PaymentABI.abi, CONTRACT_ADDRESS));
      } catch (err) { console.error(err); }
    };
    init();
  }, [metaAccount]);

  const handleReceivePayment = async () => {
    try {
      const valueWei = web3.utils.toWei(montantEth || "0.01", "ether");
      const tx = await contract.methods.receivePayment().send({ from: account, value: valueWei });
      setLastTx({ ...tx, functionName: "receivePayment" });
      const logs = tx.events?.PaiementRecu;
      if (logs) {
        const { expediteur, montant, soldeActuel } = logs.returnValues;
        setResult(`✅ Paiement reçu: ${web3.utils.fromWei(montant, "ether")} ETH`);
        setEvents(prev => [...prev, `🔔 PaiementRecu: de=${expediteur.slice(0,8)}..., montant=${web3.utils.fromWei(montant, "ether")} ETH, solde=${web3.utils.fromWei(soldeActuel, "ether")} ETH`]);
      }
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleWithdraw = async () => {
    try {
      const tx = await contract.methods.withdraw().send({ from: account });
      setLastTx({ ...tx, functionName: "withdraw" });
      const logs = tx.events?.RetraitEffectue;
      if (logs) {
        const { destinataire, montant } = logs.returnValues;
        setResult(`✅ Retrait: ${web3.utils.fromWei(montant, "ether")} ETH vers ${destinataire.slice(0,8)}...`);
        setEvents(prev => [...prev, `🔔 RetraitEffectue: ${web3.utils.fromWei(montant, "ether")} ETH → ${destinataire.slice(0,8)}...`]);
      }
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleGetBalance = async () => {
    try {
      const res = await contract.methods.getBalance().call();
      setResult(`Balance = ${web3.utils.fromWei(res, "ether")} ETH`);
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleGetSender = async () => {
    try {
      const res = await contract.methods.getSender().call({ from: account });
      setResult(`msg.sender = ${res}`);
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  const handleGetRecipient = async () => {
    try {
      const res = await contract.methods.recipient().call();
      setResult(`recipient = ${res}`);
    } catch (err) { setResult(`Erreur: ${err.message}`); }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}><h1 style={styles.title}>Exercice 8: Utilisation de msg.sender et msg.value</h1></div>
      <div style={styles.body}>
        <div style={styles.row}>
          <label style={styles.label}>Montant (ETH) :</label>
          <input style={styles.input} type="number" step="0.001" value={montantEth} onChange={e => setMontantEth(e.target.value)} placeholder="ex: 0.01" />
        </div>
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={handleReceivePayment}>receivePayment()</button>
          <button style={{ ...styles.btn, background: "#c0392b" }} onClick={handleWithdraw}>withdraw()</button>
          <button style={styles.btn} onClick={handleGetBalance}>getBalance()</button>
          <button style={styles.btn} onClick={handleGetSender}>getSender()</button>
          <button style={styles.btn} onClick={handleGetRecipient}>recipient()</button>
        </div>
        {result && <div style={styles.result}>{result}</div>}
        <div style={styles.info}><p>📌 <strong>Compte connecté :</strong> {account}</p></div>
        {events.length > 0 && (
          <div style={styles.eventsBox}>
            <h3 style={styles.eventsTitle}>📋 Événements détectés</h3>
            {events.map((ev, i) => <p key={i} style={styles.eventItem}>{ev}</p>)}
          </div>
        )}
        <Link to="/" style={styles.summaryLink}>Sommaire</Link>
      </div>
      <BlockchainInfo web3={web3} contract={contract} contractName="Payment.sol" lastTx={lastTx} />
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", background: "#f5f5f5" },
  header: { background: "#1a1a2e", color: "#fff", padding: "1.5rem", textAlign: "center" },
  title: { fontSize: "1.4rem", margin: 0 },
  body: { padding: "1.5rem 2rem" },
  row: { display: "flex", gap: "1rem", alignItems: "center" },
  label: { fontWeight: "bold", minWidth: "120px" },
  input: { padding: "0.4rem 0.8rem", border: "1px solid #ccc", borderRadius: "4px", fontSize: "0.95rem" },
  btnRow: { display: "flex", gap: "0.8rem", marginTop: "0.8rem", flexWrap: "wrap" },
  btn: { padding: "0.5rem 1.2rem", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" },
  result: { marginTop: "1rem", padding: "0.8rem 1rem", background: "#e8f5e9", border: "1px solid #4caf50", borderRadius: "4px", fontWeight: "bold" },
  info: { marginTop: "1rem", padding: "0.8rem", background: "#e3f2fd", borderRadius: "4px", fontSize: "0.9rem" },
  eventsBox: { marginTop: "1rem", padding: "1rem", background: "#1a1a2e", borderRadius: "8px" },
  eventsTitle: { color: "#a8dadc", marginBottom: "0.5rem", fontSize: "1rem" },
  eventItem: { color: "#fff", fontSize: "0.85rem", margin: "0.3rem 0", fontFamily: "monospace" },
  summaryLink: { display: "inline-block", marginTop: "1rem", color: "#1a73e8", textDecoration: "underline" },
};

export default Exercice8;
