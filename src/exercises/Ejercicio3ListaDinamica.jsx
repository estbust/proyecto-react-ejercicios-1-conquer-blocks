import { useState } from "react";

export default function Ejercicio3ListaDinamica() {
  const [items, setItems] = useState([]);
  const [texto, setTexto] = useState("");

  const agregarItem = () => {
    if (texto.trim() !== "") {
      setItems([...items, texto]);
      setTexto("");
    }
  };

  const eliminarItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const manejarTeclado = (e) => {
    if (e.key === 'Enter') {
      agregarItem();
    }
  };

  return (
    <div style={{
      padding: '2rem',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
      maxWidth: '500px',
      margin: '0 auto'
    }}>
      <h2 style={{ color: '#1f2937', marginTop: 0, textAlign: 'center', marginBottom: '2rem' }}>
        Lista Dinámica
      </h2>
      
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <input
          type="text"
          value={texto}
          placeholder="Ej. Comprar comida..."
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={manejarTeclado}
          style={{
            flex: 1,
            padding: '0.8rem 1rem',
            borderRadius: '8px',
            border: '1px solid #d1d5db',
            fontSize: '1rem',
            outline: 'none',
            boxSizing: 'border-box'
          }}
        />
        <button 
          onClick={agregarItem}
          style={{
            backgroundColor: '#347eaf',
            color: 'white',
            border: 'none',
            padding: '0 1.5rem',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Agregar
        </button>
      </div>


      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#9ca3af', fontStyle: 'italic', margin: '2rem 0' }}>
            Tu lista está vacía.
          </p>
        ) : (
          items.map((item, index) => (
            <li 
              key={index}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.8rem 1rem',
                backgroundColor: '#f9fafb',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                marginBottom: '0.5rem'
              }}
            >
              <span style={{ color: '#374151', fontWeight: '500' }}>{item}</span>
              
              <button 
                onClick={() => eliminarItem(index)}
                style={{
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  padding: '0.4rem 0.8rem',
                  borderRadius: '6px',
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Eliminar
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}