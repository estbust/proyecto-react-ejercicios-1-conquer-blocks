import { useState } from 'react';

export default function Ejercicio2ContadorClics() {
  const [contador, setContador] = useState(0);

  const manejarClic = () => {
    setContador((estadoAnterior) => estadoAnterior + 1);
  };

  const reiniciarContador = () => {
    setContador(0);
  };

  return (
    <div style={{ 
      textAlign: 'center', 
      padding: '3rem 2rem', 
      backgroundColor: '#ffffff', 
      borderRadius: '16px', 
      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
      maxWidth: '400px',
      margin: '0 auto'
    }}>
      <h2 style={{ color: '#1f2937', marginTop: 0 }}>Contador de Clics</h2>

      <div style={{ margin: '2.5rem 0' }}>
        <span style={{ 
          fontSize: '6rem', 
          fontWeight: '900', 
          color: '#3b82f6', 
          display: 'block',
          lineHeight: '1'
        }}>
          {contador}
        </span>
        <span style={{ color: '#6b7280', fontSize: '1.2rem', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '2px' }}>
          Clics Totales
        </span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <button 
          className="menu-button" 
          onClick={manejarClic}
          style={{ padding: '0.8rem 1.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}
        >
          Incrementar +
        </button>
        
        <button 
          className="back-button" 
          onClick={reiniciarContador}
          disabled={contador === 0}
          style={{ 
            padding: '0.8rem 1.5rem', 
            fontSize: '1.1rem',
            opacity: contador === 0 ? 0.5 : 1,
            cursor: contador === 0 ? 'not-allowed' : 'pointer'
          }}
        >
          Reiniciar
        </button>
      </div>
    </div>
  );
}