import { useState } from "react";

export default function Ejercicio8ContadorPalabras() {
  const [texto, setTexto] = useState("");

  const contadorPalabras = texto.trim() === "" ? 0 : texto.trim().split(/\s+/).length;
  const contadorCaracteres = texto.replace(/\s+/g, '').length;

  return (
    <div style={{
      padding: '2.5rem',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <h2 style={{ color: '#1f2937', marginTop: 0, textAlign: 'center', marginBottom: '1.5rem' }}>
        Contador de Palabras y Caracteres
      </h2>
      
      <textarea
        placeholder="Escribe tu texto aquí..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={5}
        style={{ 
          width: "100%", 
          padding: "1rem",
          borderRadius: "8px",
          border: "2px solid #e5e7eb",
          fontSize: "1rem",
          fontFamily: "inherit",
          outline: "none",
          boxSizing: "border-box",
          resize: "vertical",
          marginBottom: "1.5rem",
          backgroundColor: '#f9fafb'
        }}
      ></textarea>
      
      <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
        
        <div style={{ 
          textAlign: "center", 
          backgroundColor: '#eff6ff',
          padding: '1.5rem 1rem', 
          borderRadius: '12px', 
          flex: 1 
        }}>
          <span style={{ display: "block", fontSize: "2.5rem", fontWeight: "900", color: '#3b82f6', lineHeight: '1' }}>
            {contadorPalabras}
          </span>
          <span style={{ fontSize: "0.85rem", color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold', marginTop: '0.5rem', display: 'block' }}>
            Palabras
          </span>
        </div>
        
        <div style={{ 
          textAlign: "center", 
          backgroundColor: '#ecfdf5',
          padding: '1.5rem 1rem', 
          borderRadius: '12px', 
          flex: 1 
        }}>
          <span style={{ display: "block", fontSize: "2.5rem", fontWeight: "900", color: '#10b981', lineHeight: '1' }}>
            {contadorCaracteres}
          </span>
          <span style={{ fontSize: "0.85rem", color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold', marginTop: '0.5rem', display: 'block' }}>
            Caracteres
          </span>
        </div>

      </div>
    </div>
  );
}