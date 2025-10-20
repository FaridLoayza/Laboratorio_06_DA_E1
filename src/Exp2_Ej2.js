import React from 'react';

function ListaCursos(props) {
  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <h3>Lista de cursos:</h3>
      <ul style={{ listStyle: 'none' }}>
        {props.cursos.map((curso, index) => (
          <li key={index}>
            {curso.nombre} — <strong>{curso.creditos} créditos</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaCursos;
