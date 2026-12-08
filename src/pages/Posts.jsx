import { useState, useEffect } from 'react';
import PostForm from '../components/PostForm';
import PostCard from '../components/PostCard';

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState(null);
  const [feedback, setFeedback] = useState('');

  const showFeedback = (msg) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3500);
  };

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=15')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error al cargar publicaciones:', err);
        setLoading(false);
      });
  }, []);

  const handleSavePost = async (postData) => {
    if (editingPost) {
      // Actualizar (PUT)
      try {
        await fetch(`https://jsonplaceholder.typicode.com/posts/${editingPost.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...editingPost, ...postData }),
        });
        // Actualizamos el estado local (JSONPlaceholder simula la respuesta)
        setPosts(posts.map((p) => (p.id === editingPost.id ? { ...p, ...postData } : p)));
        setEditingPost(null);
        showFeedback('Publicación actualizada correctamente.');
      } catch (error) {
        console.error('Error al editar:', error);
      }
    } else {
      // Crear (POST)
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...postData, userId: 1 }),
        });
        const newPost = await res.json();
        // Generamos un ID único local para evitar colisiones si se crean varios
        newPost.id = Date.now();
        setPosts([newPost, ...posts]);
        showFeedback('Publicación creada exitosamente.');
      } catch (error) {
        console.error('Error al crear:', error);
      }
    }
  };

  const handleDeletePost = async (id) => {
    try {
      await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'DELETE',
      });
      setPosts(posts.filter((post) => post.id !== id));
      if (editingPost?.id === id) setEditingPost(null);
      showFeedback('Publicación eliminada.');
    } catch (error) {
      console.error('Error al eliminar:', error);
    }
  };

  return (
    <div>
      <h2>Gestión de Publicaciones</h2>
      {feedback && <div className="alert success">{feedback}</div>}

      <PostForm
        onSave={handleSavePost}
        editingPost={editingPost}
        onCancelEdit={() => setEditingPost(null)}
      />

      {loading ? (
        <p className="info-msg">Cargando publicaciones...</p>
      ) : posts.length === 0 ? (
        <p className="info-msg">No hay publicaciones disponibles.</p>
      ) : (
        <div className="grid">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onEdit={setEditingPost}
              onDelete={handleDeletePost}
            />
          ))}
        </div>
      )}
    </div>
  );
}