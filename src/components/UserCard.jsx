import { Link } from "react-router-dom";

export default function UserCard({ user }) {
  const initials = user.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <article className="card user-card">
      <div className="user-card__head">
        <span className="avatar" aria-hidden="true">
          {initials}
        </span>
        <div>
          <h3 className="user-card__name">{user.name}</h3>
          <a className="user-card__email" href={`mailto:${user.email}`}>
            {user.email}
          </a>
        </div>
      </div>

      <dl className="user-card__meta">
        <div>
          <dt>Empresa</dt>
          <dd>{user.company?.name ?? "Sin empresa registrada"}</dd>
        </div>
        <div>
          <dt>Ciudad</dt>
          <dd>{user.address?.city ?? "—"}</dd>
        </div>
      </dl>

      <Link className="btn btn--primary btn--block" to={`/usuarios/${user.id}`}>
        Ver publicaciones
      </Link>
    </article>
  );
}
