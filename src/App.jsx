import React, { useState } from 'react';
import './App.css';

function App() {
  const [moverNo, setMoverNo] = useState({ top: '0px', left: '0px' });

  const moverBoton = () => {
    const top = Math.floor(Math.random() * 300);
    const left = Math.floor(Math.random() * 300);
    setMoverNo({ top: `${top}px`, left: `${left}px` });
  };

  const handleSi = () => {
window.open("/respuesta.html", "_blank");

  };

  return (
    <div className="container">
      <h1>¿CHELA, QUIERES SER MI NOVIA?</h1>
      <img src="/nosotros.jpg" alt="nosotros" className="imagen" />

      <div className="botones">
        <button className="boton si" onClick={handleSi}>
          Sí
        </button>
        <button
          className="boton no"
          onMouseEnter={moverBoton}
          style={{ position: 'relative', top: moverNo.top, left: moverNo.left }}
        >
          No
        </button>
      </div>
    </div>
  );
}

export default App;
