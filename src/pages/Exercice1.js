import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Web3 from "web3";
import BlockchainInfo from "../components/BlockchainInfo";
import SommeABI from "../contracts/Somme.json";

const CONTRACT_ADDRESS = "0x09eDad3EAed5225C65B88C625eA29287905c3B2b";

const Exercice1 = () => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [result, setResult] = useState("");
  const [lastTx, setLastTx] = useState(null);
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [a, setA] = useState("");
  const [b, setB] = useState("");

   useEffect(() => {
    const init = async () => {
      try {
        const w3 = new Web3("http://127.0.0.1:8545");
        setWeb3(w3);
        const accounts = await w3.eth.getAccounts();
        setAccount(accounts[0]);
        const c = new w3.eth.Contract(SommeABI.abi, CONTRACT_ADDRESS);
        setContract(c);
      } catch (err) {
        console.error(err);
         }
    };
    init();
  }, []);
  const handleAddition1 = async () => {
    try {
      const res = await contract.methods.addition1().call();
      setResult(`Résultat addition1() = ${res.toString()}`);
    } catch (err) {
      setResult(`Erreur: ${err.message}`);
    }
  };
 const handleAddition2 = async () => {
    try {
      const res = await contract.methods.addition2(a, b).call();
      setResult(`Résultat addition2(${a}, ${b}) = ${res.toString()}`);
    } catch (err) {
      setResult(`Erreur: ${err.message}`);
    }
  };
  const handleSetNombres = async () => {
    try {
      const tx = await contract.methods.setNombres(n1, n2).send({ from: account });
      setLastTx({ ...tx, functionName: "setNombres" });
      setResult(`Nombres mis à jour : nombre1=${n1}, nombre2=${n2}`);
    } catch (err) {
      setResult(`Erreur: ${err.message}`);
    }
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
            <input style={styles.input} type="number" value={n1}
              onChange={e => setN1(e.target.value)} placeholder="Nombre 1" />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Nombre 2 :</label>
            <input style={styles.input} type="number" value={n2}
              onChange={e => setN2(e.target.value)} placeholder="Nombre 2" />
          </div>
        </div>
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={handleSetNombres}>Set Variables</button>
          <button style={styles.btn} onClick={handleAddition1}>addition1()</button>
        </div>
        <div style={{ ...styles.row, marginTop: "1rem" }}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>a :</label>
            <input style={styles.input} type="number" value={a}
              onChange={e => setA(e.target.value)} placeholder="a" />
          </div>
 <div style={styles.inputGroup}>
            <label style={styles.label}>b :</label>
            <input style={styles.input} type="number" value={b}
              onChange={e => setB(e.target.value)} placeholder="b" />
          </div>
        </div>
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={handleAddition2}>addition2(a, b)</button>
        </div>
        {result && <div style={styles.result}>{result}</div>}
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
  summaryLink: { display: "inline-block", marginTop: "1rem", color: "#1a73e8", textDecoration: "underline" },
};
export default Exercice1;