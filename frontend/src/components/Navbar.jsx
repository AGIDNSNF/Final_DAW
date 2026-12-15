import { useNavigate } from 'react-router-dom';
import { logout, getUsername } from '../services/authService';

export default function Navbar() {
  const navigate = useNavigate();

  const salir = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar">
      <span className="brand">UNCP · Gestión de Estudiantes</span>
      <div className="navbar-right">
        <span className="user">{getUsername()}</span>
        <button className="btn btn-outline" onClick={salir}>Cerrar sesión</button>
      </div>
    </header>
  );
}