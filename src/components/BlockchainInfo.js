import React, { useState, useEffect } from "react";

const BlockchainInfo = ({ web3, contract, contractName, lastTx }) => {
const [blockInfo, setBlockInfo] = useState(null);
const [account, setAccount] = useState("");
const [networkId, setNetworkId] = useState("");
const [networkUrl] = useState("HTTP://127.0.0.1:8545");

useEffect(() => {
if (!web3) return;
const load = async () => {
try {
const accounts = await web3.eth.getAccounts();
setAccount(accounts[0] || "");
const netId = await web3.eth.net.getId();
setNetworkId(String(netId));
const blockNum = await web3.eth.getBlockNumber();
const block = await web3.eth.getBlock(blockNum);
// Convert all BigInt to string
const safeBlock = JSON.parse(JSON.stringify(block, (key, value) =>
typeof value === 'bigint' ? value.toString() : value
));
setBlockInfo(safeBlock);
} catch (err) {
console.error("BlockchainInfo error:", err);
}
};
load();
}, [web3, lastTx]);

return (
<div style={styles.container}>
<h2 style={styles.title}>Informations de la Blockchain</h2>
<div style={styles.grid}>
<div style={styles.card}>
<h3 style={styles.cardTitle}>Blockchain</h3>
<div style={styles.section}>
<p style={styles.sectionTitle}>Infos du réseau :</p>
<p><span style={styles.label}>URL :</span> {networkUrl}</p>
<p><span style={styles.label}>ID :</span> {networkId}</p>
</div>
{contract && (
<div style={styles.section}>
<p style={styles.sectionTitle}>Infos du contrat :</p>
<p><span style={styles.label}>Adresse :</span> <span style={styles.hash}>{contract._address}</span></p>
<p><span style={styles.label}>Compte :</span> <span style={styles.hash}>{account}</span></p>
</div>
)}
{blockInfo && (
<div style={styles.section}>
<p style={styles.sectionTitle}>Infos du dernier bloc :</p>
<p><span style={styles.label}>N° :</span> #{String(blockInfo.number)}</p>
<p><span style={styles.label}>Hash :</span> <span style={styles.hash}>{blockInfo.hash}</span></p>
<p><span style={styles.label}>Timestamp :</span> {new Date(Number(blockInfo.timestamp) * 1000).toLocaleString()}</p>
<p><span style={styles.label}>parentHash :</span> <span style={styles.hash}>{blockInfo.parentHash}</span></p>
<p><span style={styles.label}>nonce :</span> {String(blockInfo.nonce || "N/A")}</p>
<p><span style={styles.label}>transactions :</span> {blockInfo.transactions?.length || 0}</p>
<p><span style={styles.label}>miner :</span> <span style={styles.hash}>{blockInfo.miner}</span></p>
<p><span style={styles.label}>difficulty :</span> {String(blockInfo.difficulty || 0)}</p>
<p><span style={styles.label}>gasLimit :</span> {String(blockInfo.gasLimit)}</p>
<p><span style={styles.label}>gasUsed :</span> {String(blockInfo.gasUsed)}</p>
<p><span style={styles.label}>size :</span> {String(blockInfo.size || "N/A")}</p>
</div>
)}
</div>
<div style={styles.card}>
      <h3 style={styles.cardTitle}>Transactions ({lastTx ? 1 : 0})</h3>
      {lastTx ? (
        <div style={styles.section}>
          <p style={styles.sectionTitle}>Transaction #1</p>
          <p><span style={styles.label}>Numéro :</span> 1</p>
          <p><span style={styles.label}>Expéditeur :</span> <span style={styles.hash}>{lastTx.from}</span></p>
          <p><span style={styles.label}>Destinataire :</span> <span style={styles.hash}>{lastTx.to}</span></p>
          <p><span style={styles.label}>Hash :</span> <span style={styles.hash}>{lastTx.transactionHash}</span></p>
          <p><span style={styles.label}>Montant :</span> 0 ETH</p>
          <p><span style={styles.label}>Nonce :</span> {String(lastTx.nonce || "N/A")}</p>
          <p><span style={styles.label}>Limite de Gas :</span> {String(lastTx.gasLimit || 90000)}</p>
          <p><span style={styles.label}>Gas utilisé :</span> {String(lastTx.gasUsed || "N/A")}</p>
          <p><span style={styles.label}>Statut :</span> {lastTx.status ? "✅ Succès" : "❌ Échec"}</p>
          <p><span style={styles.label}>Bloc :</span> {String(lastTx.blockNumber)}</p>
          <p><span style={styles.label}>Horodatage :</span> Date inconnue</p>
          <p><span style={styles.label}>Fonction appelée :</span> {lastTx.functionName || "N/A"}</p>
          <p><span style={styles.label}>Nom du contrat :</span> {contractName || "N/A"}</p>
        </div>
      ) : (
        <p style={{ color: "#aaa", padding: "1rem" }}>Aucune transaction encore effectuée.</p>
      )}
    </div>
  </div>
</div>
);
};

const styles = {
container: { marginTop: "2rem", background: "#1a1a2e", borderRadius: "8px", padding: "1.5rem" },
title: { textAlign: "center", color: "#fff", fontSize: "1.3rem", marginBottom: "1.5rem", background: "#16213e", padding: "0.8rem", borderRadius: "6px" },
grid: { display:"grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" },
card: { background: "#16213e", borderRadius: "8px", padding: "1rem" },
cardTitle: { color: "#e94560", fontSize: "1rem", marginBottom: "0.8rem", borderBottom: "1px solid #e94560", paddingBottom: "0.4rem" },
section: { marginBottom: "1rem", fontSize: "0.78rem", color: "#ccc"},
sectionTitle: { color: "#fff", fontWeight: "bold", marginBottom: "0.4rem", background: "#0f3460", padding: "0.3rem 0.5rem", borderRadius: "4px" },
label: { color: "#e94560", fontWeight: "bold" },
hash: { fontSize: "0.72rem", wordBreak: "break-all", color: "#a8dadc" },
};

export default BlockchainInfo;