import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { login, register, isAuthenticated } from '../services/authService';
import { mensajeError } from '../api/axios';

export default function Login() {
  const navigate = useNavigate();
  const [modoRegistro, setModoRegistro] = useState(false);
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');
  const [cargando, setCargando] = useState(false);

  if (isAuthenticated()) return <Navigate to="/students" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const cambiarModo = () => {
    setModoRegistro(!modoRegistro);
    setError('');
    setExito('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setExito('');
    if (!form.username.trim() || !form.password) {
      setError('Completa el usuario y la contraseña');
      return;
    }
    setCargando(true);
    try {
      if (modoRegistro) {
        await register(form.username.trim(), form.password);
        setExito('Cuenta creada. Ahora inicia sesión.');
        setModoRegistro(false);
        setForm({ ...form, password: '' });
      } else {
        await login(form.username.trim(), form.password);
        navigate('/students', { replace: true });
      }
    } catch (err) {
      setError(mensajeError(err));
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={handleSubmit}>
        <h1>Sistema de Estudiantes</h1>
        <p className="subtitle">
          {modoRegistro ? 'Crea tu cuenta' : 'Inicia sesión para continuar'}
        </p>

        {error && <div className="alert alert-error">{error}</div>}
        {exito && <div className="alert alert-success">{exito}</div>}

        <label>
          Usuario
          <input name="username" value={form.username} onChange={handleChange}
                 autoComplete="username" />
        </label>
        <label>
          Contraseña
          <input type="password" name="password" value={form.password} onChange={handleChange}
                 autoComplete={modoRegistro ? 'new-password' : 'current-password'} />
        </label>

        <button type="submit" className="btn btn-primary btn-block" disabled={cargando}>
          {cargando ? 'Procesando...' : modoRegistro ? 'Registrarme' : 'Ingresar'}
        </button>
        <button type="button" className="btn-link" onClick={cambiarModo}>
          {modoRegistro ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
        </button>
      </form>
    </div>
  );
}