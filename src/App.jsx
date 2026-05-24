import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Inicio from './paginas/Inicio';
import PanelUsuarios from './paginas/PanelUsuarios';
import NoEncontrado from './paginas/NoEncontrado'; // 👈 1. Importamos la página 404

/* 
function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
        
        <nav style={{ display: 'flex', gap: '1.5rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '2px solid #eee' }}>
          <Link to="/" style={{ color: '#007bff', fontWeight: 'bold', textDecoration: 'none' }}>Inicio</Link>
          <Link to="/usuarios" style={{ color: '#007bff', fontWeight: 'bold', textDecoration: 'none' }}>Usuarios</Link>
        </nav>

        <h1>Sistema de Rutas 🧭</h1>

        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/usuarios" element={<PanelUsuarios />} />
          
          {/* 👈 2. El comodín "*" atrapa cualquier URL loca que no sean las de arriba /}
          <Route path="*" element={<NoEncontrado />} /> 
        </Routes>

      </div>
    </BrowserRouter>
  );
}
export default App;
*/

// Componente auxiliar para que el link se ilumine cuando esté activo
function NavLink({ to, children }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      style={{ 
        color: isActive ? '#007bff' : '#6c757d', 
        fontWeight: '600', 
        textDecoration: 'none',
        padding: '0.5rem 1rem',
        borderRadius: '6px',
        backgroundColor: isActive ? '#e7f1ff' : 'transparent',
        transition: 'all 0.2s ease-in-out'
      }}
    >
      {children}
    </Link>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div style={{ 
        backgroundColor: '#f8f9fa', 
        minHeight: '100vh', 
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        padding: '2rem 1rem',
        color: '#212529'
      }}>
        <div style={{ maxWidth: '650px', margin: '0 auto', backgroundColor: '#ffffff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          
          {/* MENÚ SUPERIOR ESTILO MODERNO */}
          <nav style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid #dee2e6' }}>
            <NavLink to="/">Inicio</NavLink>
            <NavLink to="/usuarios">Usuarios</NavLink>
          </nav>

          {/* CONTENIDO DENTRO DE LAS RUTAS */}
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/usuarios" element={<PanelUsuarios />} />
            <Route path="*" element={<NoEncontrado />} /> 
          </Routes>

        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

