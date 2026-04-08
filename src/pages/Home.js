import React from "react";
import { Link } from "react-router-dom";

const exercises = [
  { id: 1, path: "/exercice1", title: "Exercice 1 : Somme de deux variables" },
  { id: 2, path: "/exercice2", title: "Exercice 2 : Conversion des cryptomonnaies" },
  { id: 3, path: "/exercice3", title: "Exercice 3 : Traitement des chaines de caractères" },
  { id: 4, path: "/exercice4", title: "Exercice 4 : Tester le signe d'un nombre" },
  { id: 5, path: "/exercice5", title: "Exercice 5 : Tester la parité d'un nombre" },
  { id: 6, path: "/exercice6", title: "Exercice 6 : Gestion des tableaux" },
  { id: 7, path: "/exercice7", title: "Exercice 7 : Programmation Orientée Objet (Formes géométriques)" },
  { id: 8, path: "/exercice8", title: "Exercice 8 : Utilisation des variables globales (msg.sender et msg.value)" },
];

const Home = () => {
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.h1}>Projet de Fin de Module</h1>
        <h2 style={styles.h2}>Développement d'une dApp pour le TP 3</h2>
        <h3 style={styles.h3}>Solidity, Truffle et ReactJS</h3>
      </div>
      <div style={styles.menu}>
        {exercises.map((ex) => (
          <Link key={ex.id} to={ex.path} style={styles.link}>
            {ex.title}
          </Link>
        ))}
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", background: "#f5f5f5", display: "flex", flexDirection: "column", alignItems: "center" },
  header: {
    width: "100%", background: "#1a1a2e", color: "#fff",
    padding: "2rem", textAlign: "center", marginBottom: "2rem"
  },
  h1: { fontSize: "2rem", margin: "0.3rem 0" },
  h2: { fontSize: "1.5rem", margin: "0.3rem 0" },
  h3: { fontSize: "1.1rem", fontStyle: "italic", margin: "0.3rem 0", color: "#a8dadc" },
  menu: { display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8rem", width: "100%", maxWidth: "700px" },
  link: {
    color: "#1a73e8", textDecoration: "underline", fontSize: "1.1rem",
    padding: "0.5rem 1rem", cursor: "pointer"
  },
};

export default Home;
