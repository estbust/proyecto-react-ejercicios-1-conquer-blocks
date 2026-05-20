import { useState, useEffect } from "react";

export default function Ejercicio6Temporizador() {
  const [tiempo, setTiempo] = useState(0);
  const [corriendo, setCorriendo] = useState(false);

  const formatearTiempo = (segundos) => {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segundosRestantes = segundos % 60;

    return `${horas.toString().padStart(2, "0")}:${minutos
      .toString()
      .padStart(2, "0")}:${segundosRestantes.toString().padStart(2, "0")}`;
  };

  const iniciar = () => {
    if (!corriendo) {
      setCorriendo(true);
    }
  };

  const detener = () => {
    setCorriendo(false);
  };

  const reiniciar = () => {
    setTiempo(0);
    setCorriendo(false);
  };

  useEffect(() => {
    if (corriendo) {
      const intervalo = setInterval(() => {
        setTiempo((prevTiempo) => prevTiempo + 1);
      }, 1000);
      return () => clearInterval(intervalo);
    }
    return undefined;
  }, [corriendo]);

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
        Temporizador
      </h2>

      <div style={{
        backgroundColor: '#1f2937', 
        color: '#10b981', 
        padding: '1.5rem',
        borderRadius: '12px',
        fontSize: '3.5rem',
        fontFamily: 'monospace',
        fontWeight: 'bold',
        letterSpacing: '4px',
        marginBottom: '2rem',
        boxShadow: 'inset 0 4px 6px rgba(0,0,0,0.5)'
      }}>
        {formatearTiempo(tiempo)}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <button 
          onClick={iniciar} 
          disabled={corriendo}
          style={{
            backgroundColor: '#10b981',
            color: 'white',
            border: 'none',
            padding: '0.8rem 1.5rem',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '1rem',
            cursor: corriendo ? 'not-allowed' : 'pointer',
            opacity: corriendo ? 0.5 : 1,
            transition: 'opacity 0.2s'
          }}
        >
          ▶ Iniciar
        </button>
        
        <button 
          onClick={detener} 
          disabled={!corriendo}
          style={{
            backgroundColor: '#f59e0b',
            color: 'white',
            border: 'none',
            padding: '0.8rem 1.5rem',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '1rem',
            cursor: !corriendo ? 'not-allowed' : 'pointer',
            opacity: !corriendo ? 0.5 : 1,
            transition: 'opacity 0.2s'
          }}
        >
          ⏸ Pausar
        </button>
        
        <button 
          onClick={reiniciar} 
          disabled={tiempo === 0 && !corriendo}
          style={{
            backgroundColor: '#6b7280',
            color: 'white',
            border: 'none',
            padding: '0.8rem 1.5rem',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '1rem',
            cursor: (tiempo === 0 && !corriendo) ? 'not-allowed' : 'pointer',
            opacity: (tiempo === 0 && !corriendo) ? 0.5 : 1,
            transition: 'opacity 0.2s'
          }}
        >
          ⏹ Reiniciar
        </button>
      </div>
    </div>
  );
}