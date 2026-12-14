import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import Loader from "../components/Loader.jsx";
import PostCard from "../components/PostCard.jsx";
import PostForm from "../components/PostForm.jsx";
import { usePosts } from "../context/PostsContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { useApiResource } from "../hooks/useApiResource.js";
import { getUsers } from "../api/postsApi.js";

const PAGE_SIZE = 9;

export default function Posts() {
  const { posts, loading, error, saving, reload, addPost, editPost, removePost } =
    usePosts();
  const usersResource = useApiResource(getUsers);
  const { showToast } = useToast();

  const [mode, setMode] = useState("create"); // "create" | "edit"
  const [editingPost, setEditingPost] = useState(null);
  const [postToDelete, setPostToDelete] = useState(null);
  const [search, setSearch] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const users = usersResource.data ?? [];
  const usersById = useMemo(() => {
    const map = new Map();
    users.forEach((user) => map.set(user.id, user.name));
    return map;
  }, [users]);

  const filteredPosts = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return posts;
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(term) ||
        post.body.toLowerCase().includes(term)
    );
  }, [posts, search]);

  const visiblePosts = filteredPosts.slice(0, visible);

  /* --------------------------- Crear / editar --------------------------- */

  async function handleCreate(values) {
    try {
      const saved = await addPost(values);
      setMode("create");
      setVisible(PAGE_SIZE);
      showToast(`¡Publicación creada! "#${saved.id}" ya aparece en la lista.`, "success");
    } catch (err) {
      showToast(err.message || "No se pudo crear la publicación.", "error");
    }
  }

  async function handleUpdate(values) {
    if (!editingPost) return;
    try {
      await editPost(editingPost.id, values);
      showToast("Publicación editada correctamente.", "success");
      setEditingPost(null);
      setMode("create");
    } catch (err) {
      showToast(err.message || "No se pudo editar la publicación.", "error");
    }
  }

  function handleStartEdit(post) {
    setEditingPost(post);
    setMode("edit");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCancelEdit() {
    setEditingPost(null);
    setMode("create");
  }

  async function handleConfirmDelete() {
    if (!postToDelete) return;
    try {
      await removePost(postToDelete.id);
      showToast(`Publicación eliminada: "#${postToDelete.id}".`, "success");
      if (editingPost?.id === postToDelete.id) {
        setEditingPost(null);
        setMode("create");
      }
      setPostToDelete(null);
    } catch (err) {
      showToast(err.message || "No se pudo eliminar la publicación.", "error");
    }
  }

  /* ------------------------------- Render ------------------------------- */

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <span className="eyebrow">GET /posts · POST · PUT · DELETE</span>
          <h1 className="page-title">Publicaciones</h1>
          <p className="page-sub">
            Crea, edita y elimina publicaciones. Los formularios validan que ningún
            campo quede vacío antes de enviar.
          </p>
        </div>
        <span className="badge badge--count">
          {loading ? "—" : `${posts.length} publicaciones`}
        </span>
      </header>

      {!usersResource.loading && usersResource.error && (
        <ErrorMessage
          message={`No se pudo cargar la lista de autores: ${usersResource.error}`}
          onRetry={usersResource.reload}
        />
      )}

      <div className="posts-layout">
        <aside className="posts-sidebar">
          <section className="card form-card">
            <div className="form-card__head">
              <h2 className="form-card__title">
                {mode === "edit" ? "Editar publicación" : "Nueva publicación"}
              </h2>
              <span className="badge badge--soft">
                {mode === "edit" ? `#${editingPost?.id}` : "POST /posts"}
              </span>
            </div>

            {mode === "edit" && editingPost && (
              <p className="form-card__hint">
                Estás editando: <strong>{editingPost.title}</strong>
              </p>
            )}

            <PostForm
              key={mode === "edit" ? `edit-${editingPost?.id}` : "create"}
              initialValues={
                mode === "edit" && editingPost
                  ? {
                      title: editingPost.title,
                      body: editingPost.body,
                      userId: String(editingPost.userId ?? ""),
                    }
                  : { title: "", body: "", userId: "" }
              }
              users={users}
              saving={saving}
              autoFocus={mode === "edit"}
              submitLabel={mode === "edit" ? "Guardar cambios" : "Crear publicación"}
              onSubmit={mode === "edit" ? handleUpdate : handleCreate}
              onCancel={mode === "edit" ? handleCancelEdit : undefined}
            />
          </section>

          <section className="card tip-card">
            <h3 className="tip-card__title">Consejos de validación</h3>
            <ul className="tip-card__list">
              <li>El título necesita al menos 4 caracteres.</li>
              <li>El contenido necesita al menos 10 caracteres.</li>
              <li>Debes elegir un autor de la lista.</li>
            </ul>
          </section>
        </aside>

        <section className="posts-main">
          <div className="toolbar">
            <div className="search">
              <span className="search__icon" aria-hidden="true">
                🔍
              </span>
              <input
                type="search"
                className="input"
                placeholder="Buscar por título o contenido…"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setVisible(PAGE_SIZE);
                }}
                aria-label="Buscar publicaciones"
              />
            </div>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={reload}
              disabled={loading}
            >
              Recargar API
            </button>
          </div>

          {loading && <Loader label="Cargando publicaciones…" />}

          {!loading && error && <ErrorMessage message={error} onRetry={reload} />}

          {!loading && !error && filteredPosts.length === 0 && (
            <EmptyState
              icon={search ? "🔍" : "📝"}
              title={
                search
                  ? "Sin resultados para tu búsqueda"
                  : "No hay publicaciones disponibles"
              }
              message={
                search
                  ? `No encontramos publicaciones que coincidan con "${search}". Prueba con otra palabra.`
                  : "La API no devolvió publicaciones. Puedes crear la primera con el formulario."
              }
              action={
                search ? (
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => setSearch("")}
                  >
                    Limpiar búsqueda
                  </button>
                ) : (
                  <button type="button" className="btn btn--primary" onClick={reload}>
                    Recargar
                  </button>
                )
              }
            />
          )}

          {!loading && !error && filteredPosts.length > 0 && (
            <>
              <div className="grid grid--2">
                {visiblePosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    authorName={usersById.get(post.userId)}
                    onEdit={handleStartEdit}
                    onDelete={setPostToDelete}
                    busy={saving}
                  />
                ))}
              </div>

              {filteredPosts.length > visible && (
                <div className="load-more">
                  <button
                    type="button"
                    className="btn btn--outline"
                    onClick={() => setVisible((count) => count + PAGE_SIZE)}
                  >
                    Ver más publicaciones ({filteredPosts.length - visible} restantes)
                  </button>
                </div>
              )}

              <p className="posts-main__footnote">
                ¿Quieres ver las publicaciones de un autor específico?{" "}
                <Link to="/usuarios">Entra a Usuarios</Link> y pulsa “Ver
                publicaciones”.
              </p>
            </>
          )}
        </section>
      </div>

      <ConfirmDialog
        open={Boolean(postToDelete)}
        title="Eliminar publicación"
        message={
          postToDelete
            ? `¿Seguro que quieres eliminar "#${postToDelete.id} · ${postToDelete.title}"? Esta acción no se puede deshacer.`
            : ""
        }
        busy={saving}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPostToDelete(null)}
      />
    </div>
  );
}
