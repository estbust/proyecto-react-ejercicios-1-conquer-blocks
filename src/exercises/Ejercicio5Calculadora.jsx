import { useState } from "react";

export default function Ejercicio5Calculadora() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState("");
  const [error, setError] = useState("");

  const sumar = () => {
    if (num1 === "" || num2 === "") {
      setError("Por favor, ingresa números válidos.");
      setResultado("");
      return;
    }
    setError("");
    setResultado(Number(num1) + Number(num2));
  };

  const restar = () => {
    if (num1 === "" || num2 === "") {
      setError("Por favor, ingresa números válidos.");
      setResultado("");
      return;
    }
    setError("");
    setResultado(Number(num1) - Number(num2));
  };

  const multiplicar = () => {
    if (num1 === "" || num2 === "") {
      setError("Por favor, ingresa números válidos.");
      setResultado("");
      return;
    }
    setError("");
    setResultado(Number(num1) * Number(num2));
  };

  const dividir = () => {
    if (num1 === "" || num2 === "") {
      setError("Por favor, ingresa números válidos.");
      setResultado("");
      return;
    }
    if (Number(num2) === 0) {
      setError("No se puede dividir por cero.");
      setResultado("");
      return;
    }
    setError("");
    setResultado(Number(num1) / Number(num2));
  };

  return (
    <div
      style={{
        padding: "2.5rem",
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
        maxWidth: "600px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h2 style={{ color: "#1f2937", marginTop: 0, marginBottom: "2rem" }}>
        Calculadora
      </h2>

      {error !== "" && (
        <div
          style={{
            backgroundColor: "#fee2e2",
            color: "#ef4444",
            padding: "0.8rem",
            borderRadius: "8px",
            marginBottom: "1.5rem",
            fontWeight: "bold",
          }}
        >
          {error}
        </div>
      )}

      <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        <input
          type="number"
          placeholder="Número 1"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          style={{
            flex: 1,
            padding: "0.8rem",
            borderRadius: "8px",
            border: "2px solid #e5e7eb",
            fontSize: "1.1rem",
            textAlign: "center",
            outline: "none",
          }}
        />
        <input
          type="number"
          placeholder="Número 2"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          style={{
            flex: 1,
            padding: "0.8rem",
            borderRadius: "8px",
            border: "2px solid #e5e7eb",
            fontSize: "1.1rem",
            textAlign: "center",
            outline: "none",
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0.8rem",
          marginBottom: "2rem",
        }}
      >
        <button
          className="menu-button"
          onClick={sumar}
          style={{ backgroundColor: "#3b82f6" }}
        >
          + Sumar
        </button>
        <button
          className="menu-button"
          onClick={restar}
          style={{ backgroundColor: "#10b981" }}
        >
          - Restar
        </button>
        <button
          className="menu-button"
          onClick={multiplicar}
          style={{ backgroundColor: "#f59e0b" }}
        >
          x Multiplicar
        </button>
        <button
          className="menu-button"
          onClick={dividir}
          style={{ backgroundColor: "#8b5cf6" }}
        >
          / Dividir
        </button>
      </div>

      <div
        style={{
          backgroundColor: "#f3f4f6",
          padding: "1.5rem",
          borderRadius: "12px",
          border: "2px dashed #cbd5e1",
        }}
      >
        <p
          style={{
            color: "#6b7280",
            margin: "0 0 0.5rem 0",
            textTransform: "uppercase",
            fontSize: "0.9rem",
            fontWeight: "bold",
          }}
        >
          Resultado
        </p>
        <p
          style={{
            fontSize: "2.5rem",
            fontWeight: "900",
            color: "#1f2937",
            margin: 0,
          }}
        >
          {resultado !== "" ? resultado : "0"}
        </p>
      </div>
    </div>
  );
}
