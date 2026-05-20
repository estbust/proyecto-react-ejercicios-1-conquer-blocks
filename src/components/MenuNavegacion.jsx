import React from 'react';

export default function MenuNavegacion({ onSeleccionar }) {

  const ejercicios = [
    { id: 1, titulo: "Cambiador de Color de Fondo" },
    { id: 2, titulo: "Contador de Clics" },
    { id: 3, titulo: "Lista Dinámica" },
    { id: 4, titulo: "Filtro de Búsqueda en Tiempo Real" },
    { id: 5, titulo: "Calculadora Sencilla" },
    { id: 6, titulo: "Temporizador (Inicio, Pausa, Reinicio)" },
    { id: 7, titulo: "Generador de Contraseñas Aleatorias" },
    { id: 8, titulo: "Contador de Palabras y Caracteres" },
    { id: 9, titulo: "Lista de Tareas con LocalStorage" },
  ];

  return (
    <nav className="menu-container">
      <h2>Índice de Ejercicios</h2>
      <div className="menu-grid">
        {ejercicios.map((ej) => (
          <button 
            key={ej.id} 
            onClick={() => onSeleccionar(ej.id)}
            className="menu-button"
          >
            {ej.id}. {ej.titulo}
          </button>
        ))}
      </div>
    </nav>
  );
}