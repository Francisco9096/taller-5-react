import { useState, useEffect} from 'react';
/* 
function PanelUsuarios() {
  const [usuarios] = useState([
    { id: 1, nombre: 'Ana García', correo: 'ana@email.com' },
    { id: 2, nombre: 'Carlos López', correo: 'carlos@email.com' }
  ]);

  return (
    <div style={{ marginTop: '2rem' }}>
      <h2>👥 Gestión de Usuarios</h2>
      <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
        {usuarios.map((u) => (
          <div key={u.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
            <p style={{ margin: '0 0 0.5rem 0' }}><strong>Nombre:</strong> {u.nombre}</p>
            <p style={{ margin: 0 }}><strong>Correo:</strong> {u.correo}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PanelUsuarios;
*/ 
/* 
function PanelUsuarios() {
  // 1. Estado principal: Intenta leer de LocalStorage, si no hay nada, usa los de fábrica
  const [usuarios, setUsuarios] = useState(() => {
    const datosGuardados = localStorage.getItem('usuarios_taller5');
    return datosGuardados ? JSON.parse(datosGuardados) : [
      { id: 1, nombre: 'Ana García', correo: 'ana@email.com' },
      { id: 2, nombre: 'Carlos López', correo: 'carlos@email.com' }
    ];
  });

  // 2. Estados temporales para los inputs (¡Los que se habían borrado!)
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [idEditando, setIdEditando] = useState(null);

  // 3. useEffect para guardar automáticamente en LocalStorage cuando la lista cambie
  useEffect(() => {
    localStorage.setItem('usuarios_taller5', JSON.stringify(usuarios));
  }, [usuarios]);

  // 4. Función para Guardar (Crear o Editar)
  const handleGuardarUsuario = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !correo.trim()) return;

    if (idEditando !== null) {
      // MODO EDICIÓN
      const usuariosActualizados = usuarios.map(u => 
        u.id === idEditando ? { ...u, nombre: nombre, correo: correo } : u
      );
      setUsuarios(usuariosActualizados);
      setIdEditando(null);
    } else {
      // MODO CREACIÓN
      const nuevoUsuario = {
        id: Date.now(),
        nombre: nombre,
        correo: correo
      };
      setUsuarios([...usuarios, nuevoUsuario]);
    }

    setNombre('');
    setCorreo('');
  };

  // 5. Función para pasar los datos al formulario al editar
  const handleActivarEdicion = (usuario) => {
    setIdEditando(usuario.id);
    setNombre(usuario.nombre);
    setCorreo(usuario.correo);
  };

  // 6. Función para Eliminar
  const handleEliminarUsuario = (id) => {
    setUsuarios(usuarios.filter(u => u.id !== id));
    if (idEditando === id) {
      setIdEditando(null);
      setNombre('');
      setCorreo('');
    }
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      <h2>Panel de Control de Usuarios 👥</h2>
      
      {/* FORMULARIO /}
      <form onSubmit={handleGuardarUsuario} style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: idEditando ? '#fff3cd' : '#fff' }}>
        <h3>{idEditando ? '✏️ Editando Usuario' : '➕ Registrar Nuevo Usuario'}</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <input 
            type="text" 
            placeholder="Nombre completo" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', color: '#000', backgroundColor: '#fff' }} 
          />
          <input 
            type="email" 
            placeholder="Correo electrónico" 
            value={correo} 
            onChange={(e) => setCorreo(e.target.value)} 
            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', color: '#000', backgroundColor: '#fff' }} 
          />
          <button type="submit" style={{ padding: '0.5rem', backgroundColor: idEditando ? '#ffc107' : '#007bff', color: idEditando ? '#212529' : 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
            {idEditando ? 'Guardar Cambios' : 'Agregar Usuario'}
          </button>
        </div>
      </form>

      {/* LISTA /}
      <h3>Usuarios en el Sistema:</h3>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {usuarios.map((usuario) => (
          <div key={usuario.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#f9f9f9', color: '#333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ margin: '0 0 0.5rem 0' }}><strong>Nombre:</strong> {usuario.nombre}</p>
              <p style={{ margin: 0 }}><strong>Correo:</strong> {usuario.correo}</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={() => handleActivarEdicion(usuario)} style={{ padding: '0.5rem', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Editar
              </button>
              <button onClick={() => handleEliminarUsuario(usuario.id)} style={{ padding: '0.5rem', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PanelUsuarios;
*/ 

function PanelUsuarios() {
  const [usuarios, setUsuarios] = useState(() => {
    const datosGuardados = localStorage.getItem('usuarios_taller5');
    return datosGuardados ? JSON.parse(datosGuardados) : [
      { id: 1, nombre: 'Ana García', correo: 'ana@email.com' },
      { id: 2, nombre: 'Carlos López', correo: 'carlos@email.com' }
    ];
  });

  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [idEditando, setIdEditando] = useState(null);

  useEffect(() => {
    localStorage.setItem('usuarios_taller5', JSON.stringify(usuarios));
  }, [usuarios]);

  const handleGuardarUsuario = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !correo.trim()) return;

    if (idEditando !== null) {
      const usuariosActualizados = usuarios.map(u => 
        u.id === idEditando ? { ...u, nombre, correo } : u
      );
      setUsuarios(usuariosActualizados);
      setIdEditando(null);
    } else {
      const nuevoUsuario = { id: Date.now(), nombre, correo };
      setUsuarios([...usuarios, nuevoUsuario]);
    }
    setNombre('');
    setCorreo('');
  };

  const handleActivarEdicion = (usuario) => {
    setIdEditando(usuario.id);
    setNombre(usuario.nombre);
    setCorreo(usuario.correo);
  };

  const handleEliminarUsuario = (id) => {
    setUsuarios(usuarios.filter(u => u.id !== id));
    if (idEditando === id) {
      setIdEditando(null);
      setNombre('');
      setCorreo('');
    }
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '1.5rem', color: '#1e293b' }}>Gestión de Usuarios 👥</h2>
      
      {/* FORMULARIO PREMIUM */}
      <form onSubmit={handleGuardarUsuario} style={{ 
        marginBottom: '2.5rem', 
        padding: '1.5rem', 
        borderRadius: '10px', 
        border: idEditando ? '1px solid #ffeba2' : '1px solid #e2e8f0', 
        backgroundColor: idEditando ? '#fffbeb' : '#f8fafc',
        boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)',
        transition: 'background-color 0.3s ease'
      }}>
        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem', color: idEditando ? '#b45309' : '#334155', fontWeight: '600' }}>
          {idEditando ? '✏️ Editando los datos' : '➕ Registrar Nuevo Usuario'}
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <input 
            type="text" 
            placeholder="Nombre completo" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
            style={{ 
                padding: '0.75rem', 
                borderRadius: '6px', 
                border: '1px solid #cbd5e1', 
                fontSize: '0.95rem', 
                outline: 'none', 
                width: '94%', 
                color: '#1e293b',
                Fontfamily: 'inherit',
                backgroundColor: '#ffffff',
             }} 
          />
          <input 
            type="email" 
            placeholder="Correo electrónico" 
            value={correo} 
            onChange={(e) => setCorreo(e.target.value)} 
            style={{ 
                padding: '0.75rem', 
                borderRadius: '6px', 
                border: '1px solid #cbd5e1', 
                fontSize: '0.95rem', 
                outline: 'none', 
                width: '94%', 
                color: '#1e293b',
                Fontfamily: 'inherit',
                backgroundColor: '#ffffff',
             }} 
          />
          <button type="submit" style={{ 
            padding: '0.75rem', 
            backgroundColor: idEditando ? '#d97706' : '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '6px', 
            fontWeight: '600', 
            fontSize: '0.95rem',
            cursor: 'pointer',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
          }}>
            {idEditando ? 'Guardar Cambios' : 'Agregar Usuario'}
          </button>
        </div>
      </form>

      {/* LISTA DE TARJETAS ESTILIZADAS */}
      <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1rem', color: '#475569' }}>Usuarios Activos:</h3>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {usuarios.map((usuario) => (
          <div key={usuario.id} style={{ 
            padding: '1.25rem', 
            border: '1px solid #e2e8f0', 
            borderRadius: '10px', 
            backgroundColor: '#ffffff', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span style={{ fontWeight: '600', color: '#1e293b', fontSize: '1.05rem' }}>{usuario.nombre}</span>
              <span style={{ color: '#64748b', fontSize: '0.9rem' }}>{usuario.correo}</span>
            </div>
            
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={() => handleActivarEdicion(usuario)} style={{ padding: '0.5rem 0.85rem', backgroundColor: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '6px', fontWeight: '500', fontSize: '0.85rem', cursor: 'pointer' }}>
                Editar
              </button>
              <button onClick={() => handleEliminarUsuario(usuario.id)} style={{ padding: '0.5rem 0.85rem', backgroundColor: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: '6px', fontWeight: '500', fontSize: '0.85rem', cursor: 'pointer' }}>
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PanelUsuarios;