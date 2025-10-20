import React from 'react';

function SaludoPersonal(props) {
  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <h3>Hola, {props.nombre} 👋</h3>
      <p>Bienvenido al curso de {props.curso}</p>
    </div>
  );
}

export default SaludoPersonal;
