import React, { useState, useEffect } from 'react';

function UsuariosAPI() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    // Se ejecuta al cargar el componente
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsuarios(data))
      .catch((error) => console.error('Error al obtener usuarios:', error));
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <h2>Usuarios desde API</h2>
      {usuarios.length === 0 ? (
        <p>Cargando datos...</p>
      ) : (
        <ul style={{ listStyle: 'none' }}>
          {usuarios.map((user) => (
            <li key={user.id}>
              {user.name} — <em>{user.email}</em>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UsuariosAPI;
