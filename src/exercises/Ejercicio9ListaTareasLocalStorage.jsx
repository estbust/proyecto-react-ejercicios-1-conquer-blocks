import { useState, useEffect } from "react";

export default function Ejercicio9ListaTareasLocalStorage() {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState("");
  const [inicializado, setInicializado] = useState(false);

  useEffect(() => {
    const tareasGuardadas = localStorage.getItem("tareas");
    if (tareasGuardadas) {
      setTareas(JSON.parse(tareasGuardadas));
    }
    setInicializado(true);
  }, []);

  useEffect(() => {
    if (inicializado) {
      localStorage.setItem("tareas", JSON.stringify(tareas));
    }
  }, [tareas, inicializado]);

  const agregarTarea = () => {
    if (nuevaTarea.trim() === "") return;
    const nueva = { id: Date.now() + Math.random(), texto: nuevaTarea, completada: false };
    setTareas([...tareas, nueva]);
    setNuevaTarea("");
  };

  const toggleTarea = (id) => {
    setTareas(tareas.map((t) =>
      t.id === id ? { ...t, completada: !t.completada } : t
    ));
  };

  const limpiarCompletadas = () => {
    setTareas(tareas.filter((t) => !t.completada));
  };

  const manejarTeclado = (e) => {
    if (e.key === 'Enter') {
      agregarTarea();
    }
  };

  const hayCompletadas = tareas.some(t => t.completada);

  return (
    <div style={{
      padding: '2.5rem',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
      maxWidth: '550px',
      margin: '0 auto'
    }}>
      <h2 style={{ color: '#1f2937', marginTop: 0, textAlign: 'center', marginBottom: '2rem' }}>
        Lista de Tareas
      </h2>
      
      <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Ej. Hacer la tarea, lavar la ropa..."
          value={nuevaTarea}
          onChange={e => setNuevaTarea(e.target.value)}
          onKeyDown={manejarTeclado}
          style={{
            flex: 1,
            padding: '0.8rem 1rem',
            borderRadius: '8px',
            border: '2px solid #e5e7eb',
            fontSize: '1rem',
            outline: 'none',
            backgroundColor: '#f9fafb'
          }}
        />
        <button 
          onClick={agregarTarea}
          style={{
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            padding: '0 1.5rem',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
        >
          Agregar
        </button>
      </div>
      
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0, color: '#4b5563', fontSize: '1.1rem' }}>Tus Tareas:</h3>
          <span style={{ backgroundColor: '#e0e7ff', color: '#4f46e5', padding: '0.2rem 0.8rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 'bold' }}>
            {tareas.length} {tareas.length === 1 ? 'tarea' : 'tareas'}
          </span>
        </div>

        <ul style={{ listStyle: "none", padding: 0, margin: 0, minHeight: '150px' }}>
          {tareas.length === 0 ? (
             <p style={{ textAlign: 'center', color: '#9ca3af', fontStyle: 'italic', marginTop: '2rem' }}>
               No tienes tareas pendientes.
             </p>
          ) : (
            tareas.map((tarea) => (
              <li 
                key={tarea.id} 
                style={{ 
                  marginBottom: "0.8rem",
                  backgroundColor: tarea.completada ? '#f3f4f6' : '#ffffff',
                  border: '1px solid #e5e7eb',
                  padding: '1rem',
                  borderRadius: '8px',
                  transition: 'all 0.2s'
                }}
              >
                <label style={{ display: "flex", alignItems: "center", gap: "1rem", cursor: "pointer", width: '100%' }}>
                  <input
                    type="checkbox"
                    checked={tarea.completada}
                    onChange={() => toggleTarea(tarea.id)}
                    style={{ transform: 'scale(1.3)', cursor: 'pointer' }}
                  />
                  <span style={{ 
                    textDecoration: tarea.completada ? "line-through" : "none",
                    color: tarea.completada ? '#9ca3af' : '#1f2937',
                    fontWeight: tarea.completada ? 'normal' : '500',
                    fontSize: '1.05rem',
                    flex: 1
                  }}>
                    {tarea.texto}
                  </span>
                </label>
              </li>
            ))
          )}
        </ul>
      </div>

      {hayCompletadas && (
        <button 
          onClick={limpiarCompletadas} 
          style={{ 
            width: '100%',
            marginTop: "1.5rem", 
            backgroundColor: "#fee2e2", 
            color: "#ef4444",
            border: '2px dashed #f87171',
            padding: '1rem',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Limpiar tareas completadas
        </button>
      )}
    </div>
  );
}