import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PostCard from '../components/PostCard';

export default function UserPosts() {
  const { id } = useParams();
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then((r) => r.json()),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`).then((r) => r.json()),
    ])
      .then(([userData, postsData]) => {
        setUser(userData);
        setPosts(postsData);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error al cargar detalle:', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="info-msg">Cargando publicaciones del usuario...</p>;

  return (
    <div>
      <Link to="/usuarios" className="btn secondary">← Volver a Usuarios</Link>
      <h2>Publicaciones de {user?.name || 'Usuario'}</h2>

      {posts.length === 0 ? (
        <p className="info-msg">Este usuario aún no tiene publicaciones registradas.</p>
      ) : (
        <div className="grid">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}