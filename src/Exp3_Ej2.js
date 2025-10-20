import React from 'react';

function ListaPersonas(props) {
  return (
    <div style={{ textAlign: 'center' }}>
      <h3>Lista de personas:</h3>
      <ul style={{ listStyle: 'none' }}>
        {props.personas.map((persona, index) => (
          <li key={index}>
            {persona.nombre} — <em>{persona.rol}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaPersonas;
