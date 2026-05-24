import { Link } from 'react-router-dom';

function NoEncontrado() {
  return (
    <div style={{ textAlign: 'center', marginTop: '3rem', color: '#dc3545' }}>
      <h2>🚫 Error 404</h2>
      <p>Lo sentimos, la página que buscas no existe en este sistema.</p>
      <Link to="/" style={{ color: '#007bff', fontWeight: 'bold' }}>Volver al Inicio</Link>
    </div>
  );
}

export default NoEncontrado;