import React from 'react';

function Saludo() {
  const hora = new Date().getHours();
  const mensaje = hora < 12 ? 'Buenos días' : 'Buenas tardes';

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>{mensaje}, Ingeniera Analucia</h2>
      <p>Este saludo se actualiza según la hora del sistema.</p>
    </div>
  );
}

export default Saludo;
