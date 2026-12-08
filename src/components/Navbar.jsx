import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>JSONPlaceholder App</h2>
      <div className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/usuarios">Usuarios</Link>
        <Link to="/publicaciones">Publicaciones</Link>
      </div>
    </nav>
  );
}