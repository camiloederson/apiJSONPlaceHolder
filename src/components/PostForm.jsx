import { useState, useEffect } from 'react';

export default function PostForm({ onSave, editingPost, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setBody(editingPost.body);
      setError('');
    } else {
      setTitle('');
      setBody('');
    }
  }, [editingPost]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError('Todos los campos son obligatorios. No se permiten espacios vacíos.');
      return;
    }
    setError('');
    onSave({ title: title.trim(), body: body.trim() });
    if (!editingPost) {
      setTitle('');
      setBody('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card form-card">
      <h3>{editingPost ? 'Editar Publicación' : 'Nueva Publicación'}</h3>
      {error && <p className="alert error">{error}</p>}
      
      <input
        type="text"
        placeholder="Título de la publicación"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Contenido de la publicación"
        rows="3"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <div className="btn-group">
        <button type="submit" className="btn primary">
          {editingPost ? 'Actualizar' : 'Publicar'}
        </button>
        {editingPost && (
          <button type="button" className="btn secondary" onClick={onCancelEdit}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}