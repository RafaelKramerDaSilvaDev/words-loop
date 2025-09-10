import React, { useState, useEffect, useRef } from "react";

// Alterna nomes no centro da tela, mudando a velocidade abruptamente.
// - Inicia em 5ms (turbo).
// - Ao clicar, alterna entre 5ms e 500ms.
// - A mudança de velocidade é instantânea.
// - A caixa que exibe o nome tem um tamanho fixo.

export default function App() {
  const nomes = [
    "Natan",
    "Carol",
    "Guilherme",
    "Francieli",
    "Yasmin",
    "Gato",
    "Mafi",
    "Cris",
    "Junior",
    "Fernando",
    "Pricila",
    "Edivan",
    "Welington",
    "Brunno",
    "Maykel",
    "Thiago",
    "Aldemir",
    "Camila",
    "Larissa",
    "Jeffley",
    "Bili",
    "Edson",
    "Elisangela",
    "Gustavo",
    "Kemuel",
    "Odilar",
    "Ari",
    "Clóvis",
    "Rafa",
  ];

  const [index, setIndex] = useState(0);
  const [intervalMs, setIntervalMs] = useState(1);
  const [rapido, setRapido] = useState(true);

  const nameIntervalRef = useRef(null);

  // Intervalo para troca de nomes
  useEffect(() => {
    if (nameIntervalRef.current) clearInterval(nameIntervalRef.current);
    nameIntervalRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % nomes.length);
    }, intervalMs);
    return () => clearInterval(nameIntervalRef.current);
  }, [intervalMs, nomes.length]);

  const toggleModo = () => {
    if (rapido) {
      // Muda para o modo lento (500ms) instantaneamente
      setIntervalMs(400);
      setRapido(false);
    } else {
      // Volta para o modo turbo (5ms) instantaneamente
      setIntervalMs(1);
      setRapido(true);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#0d1117",
        color: "white",
        fontFamily: "Inter, Arial, sans-serif",
        padding: 20,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 300,
          height: 150,
          borderRadius: 20,
          background: "#007bff",
          fontSize: 48,
          fontWeight: 800,
          textAlign: "center",
          boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
        }}
      >
        {nomes[index]}
      </div>

      <div style={{ marginTop: 24, textAlign: "center" }}>
        <div style={{ marginBottom: 8 }}>
          Intervalo atual: <strong>{intervalMs} ms</strong>, {1000 / intervalMs}{" "}
          atualizações por segundo!
        </div>
      </div>

      <button
        onClick={toggleModo}
        style={{
          marginTop: 22,
          padding: "12px 28px",
          fontSize: 16,
          borderRadius: 10,
          border: "none",
          cursor: "pointer",
          background: rapido ? "#28a745" : "#dc3545",
          color: "white",
          fontWeight: 700,
          boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
        }}
      >
        {rapido ? "Desacelerar" : "Acelerar"}
      </button>

      <div style={{ marginTop: 12, color: "#cbd5e1", fontSize: 13 }}>
        {rapido
          ? "Modo TURBO: clique para mudar para 500ms"
          : "Modo LENTO: clique para voltar para 5ms"}
      </div>
    </div>
  );
}
