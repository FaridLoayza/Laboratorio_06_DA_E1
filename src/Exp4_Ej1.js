import React, { useState } from 'react';

function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      <h2>Contador simple</h2>
      <p>Valor actual: <strong>{contador}</strong></p>
      <button onClick={() => setContador(contador + 1)}>Incrementar</button>
      <button onClick={() => setContador(contador - 1)} style={{ marginLeft: '10px' }}>
        Decrementar
      </button>
    </div>
  );
}

export default Contador;
