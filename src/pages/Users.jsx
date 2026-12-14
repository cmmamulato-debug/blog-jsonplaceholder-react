import ErrorMessage from "../components/ErrorMessage.jsx";
import Loader from "../components/Loader.jsx";
import UserCard from "../components/UserCard.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useApiResource } from "../hooks/useApiResource.js";
import { getUsers } from "../api/postsApi.js";

export default function Users() {
  const { data: users, loading, error, reload } = useApiResource(getUsers);

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <span className="eyebrow">GET /users</span>
          <h1 className="page-title">Usuarios</h1>
          <p className="page-sub">
            Datos obtenidos desde la API pública: nombre, correo y empresa.
          </p>
        </div>
        <span className="badge badge--count">
          {Array.isArray(users) ? `${users.length} usuarios` : "—"}
        </span>
      </header>

      {loading && <Loader label="Cargando usuarios…" />}

      {!loading && error && <ErrorMessage message={error} onRetry={reload} />}

      {!loading && !error && Array.isArray(users) && users.length === 0 && (
        <EmptyState
          icon="👤"
          title="No hay usuarios disponibles"
          message="La API no devolvió usuarios en este momento. Intenta recargar la lista."
          action={
            <button type="button" className="btn btn--primary" onClick={reload}>
              Recargar
            </button>
          }
        />
      )}

      {!loading && !error && users?.length > 0 && (
        <div className="grid grid--3">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}
