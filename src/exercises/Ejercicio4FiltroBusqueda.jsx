import { useState } from "react";

export default function Ejercicio4FiltroBusqueda() {
  const tripulantes = [
    "Luffy",
    "Zoro",
    "Nami",
    "Ussop",
    "Sanji",
    "Tony Tony Chopper",
    "Robin",
    "Franky",
    "Brook",
    "Jinbe",
  ];
  
  const [filtro, setFiltro] = useState("");

  const tripulantesFiltrados =
    filtro.trim() === ""
      ? []
      : tripulantes.filter((tripulante) =>
          tripulante.toLowerCase().includes(filtro.toLowerCase()),
        );

  return (
    <div style={{
      padding: '2rem',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
      maxWidth: '500px',
      margin: '0 auto'
    }}>
      <h2 style={{ color: '#1f2937', marginTop: 0, textAlign: 'center', marginBottom: '1.5rem' }}>
        Buscador de Tripulación
      </h2>
      
      <input
        type="text"
        placeholder="Buscar nakama (Ej. Luffy, Nami, Zoro...)"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        style={{
          width: '100%',
          padding: '0.8rem 1rem',
          borderRadius: '8px',
          border: '2px solid #3b82f6',
          fontSize: '1rem',
          outline: 'none',
          boxSizing: 'border-box',
          marginBottom: '1rem',
          backgroundColor: '#f9fafb'
        }}
      />

      {filtro.trim() !== "" && tripulantesFiltrados.length === 0 && (
        <p style={{ textAlign: 'center', color: '#ef4444', fontStyle: 'italic' }}>
          No se encontró ningún nakama con ese nombre...
        </p>
      )}

      {/* Lista de Resultados */}
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {tripulantesFiltrados.map((tripulante) => (
          <li 
            key={tripulante}
            style={{
              padding: '0.8rem 1rem',
              backgroundColor: '#f3f4f6',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              marginBottom: '0.5rem',
              color: '#374151',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
           {tripulante}
          </li>
        ))}
      </ul>
    </div>
  );
}