import { useState } from 'react';
import MenuNavegacion from './components/MenuNavegacion';

import Ejercicio1CambiadorColor from './exercises/Ejercicio1CambiadorColor';
import Ejercicio2ContadorClics from './exercises/Ejercicio2ContadorClics';
import Ejercicio3ListaDinamica from './exercises/Ejercicio3ListaDinamica';
import Ejercicio4FiltroBusqueda from './exercises/Ejercicio4FiltroBusqueda';
import Ejercicio5Calculadora from './exercises/Ejercicio5Calculadora';
import Ejercicio6Temporizador from './exercises/Ejercicio6Temporizador';
import Ejercicio7GeneradorContraseñas from './exercises/Ejercicio7GeneradorContraseñas';
import Ejercicio8ContadorPalabras from './exercises/Ejercicio8ContadorPalabras';
import Ejercicio9ListaTareasLocalStorage from './exercises/Ejercicio9ListaTareasLocalStorage';

function App() {
  const [ejercicioActivo, setEjercicioActivo] = useState(0);

  const renderEjercicio = () => {
    switch (ejercicioActivo) {
      case 1: return <Ejercicio1CambiadorColor />;
      case 2: return <Ejercicio2ContadorClics />;
      case 3: return <Ejercicio3ListaDinamica />;
      case 4: return <Ejercicio4FiltroBusqueda />;
      case 5: return <Ejercicio5Calculadora />;
      case 6: return <Ejercicio6Temporizador />;
      case 7: return <Ejercicio7GeneradorContraseñas />;
      case 8: return <Ejercicio8ContadorPalabras />;
      case 9: return <Ejercicio9ListaTareasLocalStorage />;
      default: return null;
    }
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Entrega ReactJS 1 - Esteban Bahamón</h1>
        {ejercicioActivo !== 0 && (
          <button onClick={() => setEjercicioActivo(0)} className="back-button">
            ⬅ Volver al Índice
          </button>
        )}
      </header>

      <section className="app-content">
        {ejercicioActivo === 0 ? (
          <div className="landing-page">
            <MenuNavegacion onSeleccionar={setEjercicioActivo} />
          </div>
        ) : (
          <div className="exercise-wrapper">
            {renderEjercicio()}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;