import React, { useState } from 'react';
function FormularioUsuario() {
  const [formData, setFormData] = useState({ nombre: '', correo: '' });
  const [usuarios, setUsuarios] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const agregarUsuario = () => {
    if (formData.nombre && formData.correo) {
      setUsuarios([...usuarios, formData]);
      setFormData({ nombre: '', correo: '' }); // limpiar campos
    }
  };
  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      <h2>Registro de Usuarios</h2>
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={formData.nombre}
        onChange={handleChange}
      />
      <input
        type="email"
        name="correo"
        placeholder="Correo"
        value={formData.correo}
        onChange={handleChange}
        style={{ marginLeft: '10px' }}
      />
      <button onClick={agregarUsuario} style={{ marginLeft: '10px' }}>
        Agregar
      </button>
      <ul style={{ listStyle: 'none', marginTop: '20px' }}>
        {usuarios.map((u, i) => (
          <li key={i}>
            {u.nombre} — <em>{u.correo}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default FormularioUsuario;
