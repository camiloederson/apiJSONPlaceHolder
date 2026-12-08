import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="home-container">
      <h1>Bienvenido al Gestor de Contenido</h1>
      <p>
        Aplicación desarrollada en React consumiendo la API pública de JSONPlaceholder.
        Explora usuarios y administra sus publicaciones.
      </p>
      <div className="btn-group center">
        <Link to="/usuarios" className="btn primary">Ver Usuarios</Link>
        <Link to="/publicaciones" className="btn secondary">Ver Publicaciones</Link>
      </div>
    </div>
  );
}