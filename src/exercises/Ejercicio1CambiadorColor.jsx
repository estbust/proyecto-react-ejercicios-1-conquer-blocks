import { useState } from 'react';

export default function Ejercicio1CambiadorColor() {
  const [colorFondo, setColorFondo] = useState('#ffffff');

  const cambiarColor = () => {
    const colores = ["#FF5733", "#33FF57", "#3357FF", "#F333FF", "#33FFF5", "#F5FF33"];
    const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    setColorFondo(colorAleatorio);
  };
  return (
    <div style={{ backgroundColor: colorFondo, minHeight: '60vh', padding: '2rem', transition: 'background-color 0.3s ease' }}>
      <h2>Ejercicio 1: Cambiador de Color</h2>
        <button onClick={cambiarColor} className="menu-button">
          Cambiar color de fondo aleatorio
        </button>
    </div>
  );
}