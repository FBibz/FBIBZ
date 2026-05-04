"use client";
import React, { useState } from "react";

export default function Home() {
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const analyze = async () => {
    if (!company) return;

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        body: JSON.stringify({ company }),
      });

      const data = await res.json();
      setResult(data.analysis);
    } catch (err) {
      setResult("Erreur lors de l'analyse.");
    }

    setLoading(false);
  };

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>📊 Analyse d’entreprise IA</h1>

      <div style={styles.card}>
        <input
          style={styles.input}
          placeholder="Ex: Tesla, Apple, LVMH..."
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <button style={styles.button} onClick={analyze}>
          {loading ? "Analyse en cours..." : "Analyser"}
        </button>
      </div>

      {result && (
        <div style={styles.result}>
          <pre style={{ whiteSpace: "pre-wrap" }}>{result}</pre>
        </div>
      )}
    </main>
  );
}

const styles = {
  container: {
    fontFamily: "Arial",
    padding: "40px",
    maxWidth: "800px",
    margin: "auto",
    textAlign: "center",
  },
  title: {
    marginBottom: "30px",
  },
  card: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    width: "60%",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#000",
    color: "#fff",
    cursor: "pointer",
  },
  result: {
    textAlign: "left",
    marginTop: "30px",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#f5f5f5",
  },
};