import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulación de login exitoso por ahora
    onLogin();
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
        <h2>{isRegister ? 'Crear Cuenta' : 'Iniciar Sesión'}</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Correo Electrónico</label>
            <input type="email" required style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', background: 'var(--bg-primary)', border: '1px solid var(--border)', color: 'white' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Contraseña</label>
            <input type="password" required style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', background: 'var(--bg-primary)', border: '1px solid var(--border)', color: 'white' }} />
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }}>
            {isRegister ? 'Registrarse' : 'Ingresar'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          {isRegister ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'} {' '}
          <span onClick={() => setIsRegister(!isRegister)} style={{ color: 'var(--accent)', cursor: 'pointer', textDecoration: 'underline' }}>
            {isRegister ? 'Inicia Sesión' : 'Regístrate'}
          </span>
        </p>
      </div>
    </div>
  );
}