import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error al cargar usuarios:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="info-msg">Cargando usuarios...</p>;
  if (users.length === 0) return <p className="info-msg">No hay usuarios disponibles.</p>;

  return (
    <div>
      <h2>Lista de Usuarios</h2>
      <div className="grid">
        {users.map((user) => (
          <div key={user.id} className="card">
            <h3>{user.name}</h3>
            <p><strong>Correo:</strong> {user.email}</p>
            <p><strong>Empresa:</strong> {user.company.name}</p>
            <Link to={`/usuarios/${user.id}`} className="btn primary">
              Ver publicaciones
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}