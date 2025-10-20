import React from 'react';

function Estudiante() {
  const nombre = 'Jharen Mendoza';
  const curso = 'Desarrollo de Aplicaciones';
  const semestre = 2025;

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Información del Estudiante</h2>
      <p><strong>Nombre:</strong> {nombre}</p>
      <p><strong>Curso:</strong> {curso}</p>
      <p><strong>Semestre:</strong> {semestre}</p>
    </div>
  );
}

export default Estudiante;
