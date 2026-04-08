import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Web3 from "web3";
import BlockchainInfo from "../components/BlockchainInfo";

const CONTRACT_ADDRESS = "0x4bCe03C1a12B146AB59a25c7a9d0D5C0e54971d8";
const ABI = [
  { "inputs": [], "name": "recipient", "outputs": [{ "internalType": "address", "name": "", "type": "address" }], "stateMutability": "view", "type": "function" },
  { "inputs": [], "name": "receivePayment", "outputs": [], "stateMutability": "payable", "type": "function" },
  { "inputs": [], "name": "withdraw", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
  { "inputs": [], "name": "getBalance", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" },
  { "inputs": [], "name": "getSender", "outputs": [{ "internalType": "address", "name": "", "type": "address" }], "stateMutability": "view", "type": "function" }
];

const Exercice8 = () => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [result, setResult] = useState("");
  const [lastTx, setLastTx] = useState(null);
  const [montantEth, setMontantEth] = useState("");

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

  const handleReceivePayment = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    try {
      const valueWei = web3.utils.toWei(montantEth || "0.01", "ether");
      const tx = await contract.methods.receivePayment().send({ from: account, value: valueWei });
      setLastTx({ ...tx, functionName: "receivePayment" });
      setResult(`✅ Paiement reçu : ${montantEth} ETH envoyé au contrat.`);
    } catch (err) {
      setResult(`❌ Erreur : ${err.message}`);
    }
  };

  const handleWithdraw = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    try {
      const tx = await contract.methods.withdraw().send({ from: account });
      setLastTx({ ...tx, functionName: "withdraw" });
      setResult(`✅ Retrait effectué avec succès vers ${account}`);
    } catch (err) {
      setResult(`❌ Erreur : ${err.message}`);
    }
  };

  const handleGetBalance = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    const res = await contract.methods.getBalance().call();
    const eth = web3.utils.fromWei(res, "ether");
    setResult(`Balance du contrat = ${eth} ETH (${res} Wei)`);
  };

  const handleGetSender = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    const res = await contract.methods.getSender().call({ from: account });
    setResult(`msg.sender = ${res}`);
  };

  const handleGetRecipient = async () => {
    if (!contract) return setResult("❌ Contrat non chargé");
    const res = await contract.methods.recipient().call();
    setResult(`recipient = ${res}`);
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Exercice 8: Utilisation de msg.sender et msg.value</h1>
      </div>
      <div style={styles.body}>
        <div style={styles.row}>
          <label style={styles.label}>Montant (ETH) :</label>
          <input
            style={styles.input}
            type="number"
            step="0.001"
            value={montantEth}
            onChange={e => setMontantEth(e.target.value)}
            placeholder="ex: 0.01"
          />
        </div>
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={handleReceivePayment}>receivePayment()</button>
          <button style={{ ...styles.btn, background: "#c0392b" }} onClick={handleWithdraw}>withdraw()</button>
          <button style={styles.btn} onClick={handleGetBalance}>getBalance()</button>
          <button style={styles.btn} onClick={handleGetSender}>getSender()</button>
          <button style={styles.btn} onClick={handleGetRecipient}>recipient()</button>
        </div>
        {result && <div style={styles.result}>{result}</div>}
        <div style={styles.info}>
          <p>📌 <strong>Compte connecté :</strong> {account}</p>
        </div>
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
  summaryLink: { display: "inline-block", marginTop: "1rem", color: "#1a73e8", textDecoration: "underline" },
};

export default Exercice8;
