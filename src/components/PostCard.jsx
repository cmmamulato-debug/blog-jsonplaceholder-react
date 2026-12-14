export default function PostCard({
  post,
  authorName,
  onEdit,
  onDelete,
  busy,
  readOnly = false,
}) {
  return (
    <article className="card post-card">
      <div className="post-card__top">
        <span className="badge badge--brand">Publicación #{post.id}</span>
        {authorName && <span className="badge badge--soft">{authorName}</span>}
      </div>

      <h3 className="post-card__title">{post.title}</h3>
      <p className="post-card__body">{post.body}</p>

      {!readOnly && (
        <div className="post-card__actions">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => onEdit(post)}
            disabled={busy}
          >
            Editar
          </button>
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => onDelete(post)}
            disabled={busy}
          >
            Eliminar
          </button>
        </div>
      )}
    </article>
  );
}
