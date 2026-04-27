import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Exercice1 from "./pages/Exercice1";
import Exercice2 from "./pages/Exercice2";
import Exercice3 from "./pages/Exercice3";
import Exercice4 from "./pages/Exercice4";
import Exercice5 from "./pages/Exercice5";
import Exercice6 from "./pages/Exercice6";
import Exercice7 from "./pages/Exercice7";
import Exercice8 from "./pages/Exercice8";

function App() {
  const [account, setAccount] = useState("");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    checkConnection();
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          setConnected(true);
        } else {
          setAccount("");
          setConnected(false);
        }
      });
    }
  }, []);

  const checkConnection = async () => {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({ method: "eth_accounts" });
      if (accounts.length > 0) {
        setAccount(accounts[0]);
        setConnected(true);
      }
    }
  };

  const connectMetaMask = async () => {
    if (!window.ethereum) {
      alert("MetaMask n'est pas installé!");
      return;
    }
    try {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0]);
      setConnected(true);
    } catch (err) {
      console.error("Connexion refusée", err);
    }
  };

  return (
    <Router>
      {/* Navbar MetaMask */}
      <div style={styles.navbar}>
        <span style={styles.navTitle}>🔗 dApp TP3 — Blockchain</span>
        <div style={styles.navRight}>
          {connected ? (
            <div style={styles.connectedBadge}>
              <span style={styles.dot}>●</span>
              <span style={styles.address}>
                {account.slice(0, 6)}...{account.slice(-4)}
              </span>
            </div>
          ) : (
            <button style={styles.connectBtn} onClick={connectMetaMask}>
              🦊 Connecter MetaMask
            </button>
          )}
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Home account={account} />} />
        <Route path="/exercice1" element={<Exercice1 metaAccount={account} />} />
        <Route path="/exercice2" element={<Exercice2 metaAccount={account} />} />
        <Route path="/exercice3" element={<Exercice3 metaAccount={account} />} />
        <Route path="/exercice4" element={<Exercice4 metaAccount={account} />} />
        <Route path="/exercice5" element={<Exercice5 metaAccount={account} />} />
        <Route path="/exercice6" element={<Exercice6 metaAccount={account} />} />
        <Route path="/exercice7" element={<Exercice7 metaAccount={account} />} />
        <Route path="/exercice8" element={<Exercice8 metaAccount={account} />} />
      </Routes>
    </Router>
  );
}

const styles = {
  navbar: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    background: "#1a1a2e", padding: "0.8rem 2rem",
    position: "sticky", top: 0, zIndex: 1000,
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)"
  },
  navTitle: { color: "#a8dadc", fontWeight: "bold", fontSize: "1rem" },
  navRight: { display: "flex", alignItems: "center" },
  connectBtn: {
    background: "#e94560", color: "#fff", border: "none",
    padding: "0.5rem 1.2rem", borderRadius: "20px",
    cursor: "pointer", fontWeight: "bold", fontSize: "0.9rem"
  },
  connectedBadge: {
    display: "flex", alignItems: "center", gap: "6px",
    background: "#16213e", padding: "0.4rem 1rem",
    borderRadius: "20px", border: "1px solid #27ae60"
  },
  dot: { color: "#27ae60", fontSize: "0.8rem" },
  address: { color: "#a8dadc", fontSize: "0.85rem", fontFamily: "monospace" },
};

export default App;
