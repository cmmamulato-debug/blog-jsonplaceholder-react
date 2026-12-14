import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import Loader from "../components/Loader.jsx";
import PostCard from "../components/PostCard.jsx";
import { getUser, getPostsByUser } from "../api/postsApi.js";
import { useApiResource } from "../hooks/useApiResource.js";

export default function UserDetail() {
  const { userId } = useParams();
  const numericId = Number(userId);

  // Dos peticiones independientes: el perfil y sus publicaciones.
  const userResource = useApiResource(() => getUser(numericId), [numericId]);
  const postsResource = useApiResource(() => getPostsByUser(numericId), [numericId]);

  const user = userResource.data;
  const posts = Array.isArray(postsResource.data) ? postsResource.data : [];

  const loading = userResource.loading || postsResource.loading;
  const error = userResource.error || postsResource.error;

  return (
    <div className="page">
      <nav className="breadcrumb" aria-label="Ruta de navegación">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <Link to="/usuarios">Usuarios</Link>
        <span aria-hidden="true">/</span>
        <span className="breadcrumb__current">Usuario {userId}</span>
      </nav>

      {loading && <Loader label="Cargando perfil y publicaciones…" />}

      {!loading && error && (
        <ErrorMessage
          message={`No se pudo cargar la información del usuario ${userId}. ${error}`}
          onRetry={() => {
            userResource.reload();
            postsResource.reload();
          }}
        />
      )}

      {!loading && !error && (
        <>
          <header className="profile card">
            <div className="profile__identity">
              <span className="avatar avatar--lg" aria-hidden="true">
                {(user?.name ?? "U")
                  .split(" ")
                  .slice(0, 2)
                  .map((part) => part.charAt(0))
                  .join("")
                  .toUpperCase()}
              </span>
              <div>
                <span className="eyebrow">GET /users/{numericId}</span>
                <h1 className="page-title page-title--sm">{user?.name}</h1>
                <p className="profile__email">
                  <a href={`mailto:${user?.email}`}>{user?.email}</a>
                </p>
              </div>
            </div>

            <dl className="profile__grid">
              <div>
                <dt>Empresa</dt>
                <dd>{user?.company?.name ?? "—"}</dd>
              </div>
              <div>
                <dt>Teléfono</dt>
                <dd>{user?.phone ?? "—"}</dd>
              </div>
              <div>
                <dt>Sitio web</dt>
                <dd>{user?.website ?? "—"}</dd>
              </div>
              <div>
                <dt>Ciudad</dt>
                <dd>{user?.address?.city ?? "—"}</dd>
              </div>
            </dl>
          </header>

          <section className="section">
            <div className="section__head section__head--row">
              <div>
                <span className="eyebrow">
                  GET /posts?userId={numericId}
                </span>
                <h2 className="section__title">
                  Publicaciones de {user?.name?.split(" ")[0] ?? "este usuario"}
                </h2>
              </div>
              <span className="badge badge--count">
                {posts.length} {posts.length === 1 ? "publicación" : "publicaciones"}
              </span>
            </div>

            {posts.length === 0 ? (
              <EmptyState
                icon="🗂️"
                title="Este usuario no tiene publicaciones"
                message="Todavía no hay publicaciones registradas para este usuario en la API. Puedes crear una desde la sección de Publicaciones."
                action={
                  <Link className="btn btn--primary" to="/publicaciones">
                    Crear una publicación
                  </Link>
                }
              />
            ) : (
              <div className="grid grid--2">
                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    authorName={user?.name}
                    onEdit={() => {}}
                    onDelete={() => {}}
                    busy
                    readOnly
                  />
                ))}
              </div>
            )}
          </section>

          <div className="page-actions">
            <Link className="btn btn--outline" to="/usuarios">
              ← Volver a usuarios
            </Link>
            <Link className="btn btn--primary" to="/publicaciones">
              Ir a mis publicaciones
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
