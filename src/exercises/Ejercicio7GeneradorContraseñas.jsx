import { useState } from "react";

export default function Ejercicio7GeneradorContraseñas() {
  const [password, setPassword] = useState("");
  const [longitud, setLongitud] = useState("");
  const [error, setError] = useState("");

  const generarContraseña = () => {
    const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
    let nuevaContraseña = "";
    const longitudNum = parseInt(longitud);
    
    if (isNaN(longitudNum) || longitudNum < 4) {
      setError("Por favor, ingresa una longitud válida (mínimo 4).");
      setPassword(""); 
      return;
    }
    
    for (let i = 0; i < longitudNum; i++) {
      const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
      nuevaContraseña += caracteres.charAt(indiceAleatorio);
    }
    
    setPassword(nuevaContraseña);
    setError("");
  };

  return (
    <div style={{
      padding: '2.5rem',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
      maxWidth: '450px',
      margin: '0 auto',
      textAlign: 'center'
    }}>
      <h2 style={{ color: '#1f2937', marginTop: 0, marginBottom: '2rem' }}>
        Generador de Contraseñas 
      </h2>

      {error && (
        <div style={{ backgroundColor: '#fee2e2', color: '#ef4444', padding: '0.8rem', borderRadius: '8px', marginBottom: '1.5rem', fontWeight: 'bold' }}>
          {error}
        </div>
      )}

      <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
        <label htmlFor="longitud" style={{ color: '#4b5563', fontWeight: 'bold' }}>
          Longitud de la contraseña (mínimo 4)
        </label>
        <input
          type="number"
          id="longitud"
          min="4"
          max="100"
          value={longitud}
          onChange={(e) => setLongitud(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '200px',
            padding: '0.8rem',
            borderRadius: '8px',
            border: '2px solid #e5e7eb',
            fontSize: '1.2rem',
            textAlign: 'center',
            outline: 'none'
          }}
        />
      </div>

      <button
        onClick={generarContraseña}
        style={{
          width: '100%',
          backgroundColor: '#8b5cf6',
          color: 'white',
          border: 'none',
          padding: '1rem',
          borderRadius: '8px',
          fontWeight: 'bold',
          fontSize: '1.1rem',
          cursor: 'pointer',
          marginBottom: '2rem',
          transition: 'background-color 0.2s'
        }}
      >
        Generar Contraseña
      </button>

      <div style={{ 
        backgroundColor: '#f8fafc', 
        padding: '1.5rem', 
        borderRadius: '12px',
        border: '2px dashed #cbd5e1',
        minHeight: '80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        <p style={{ color: '#64748b', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 'bold' }}>
          Contraseña Generada
        </p>
        <p style={{ 
          fontSize: password ? '1.5rem' : '1rem', 
          color: password ? '#0f172a' : '#94a3b8', 
          margin: 0, 
          fontFamily: 'monospace',
          wordBreak: 'break-all'
        }}>
          {password || "Esperando..."}
        </p>
      </div>
    </div>
  );
}