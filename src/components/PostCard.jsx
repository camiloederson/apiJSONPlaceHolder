export default function PostCard({ post, onEdit, onDelete }) {
  return (
    <div className="card">
      <h4>{post.title}</h4>
      <p>{post.body}</p>
      {(onEdit || onDelete) && (
        <div className="btn-group">
          {onEdit && (
            <button className="btn warning" onClick={() => onEdit(post)}>
              Editar
            </button>
          )}
          {onDelete && (
            <button className="btn danger" onClick={() => onDelete(post.id)}>
              Eliminar
            </button>
          )}
        </div>
      )}
    </div>
  );
}