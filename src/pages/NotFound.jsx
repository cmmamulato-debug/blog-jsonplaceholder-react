import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page">
      <div className="empty empty--page">
        <span className="empty__code" aria-hidden="true">
          404
        </span>
        <h1 className="empty__title">Esta página no existe</h1>
        <p className="empty__message">
          La ruta que buscas no está disponible en esta aplicación. Vuelve al inicio
          para continuar navegando.
        </p>
        <div className="page-actions">
          <Link className="btn btn--primary" to="/">
            Ir al inicio
          </Link>
          <Link className="btn btn--outline" to="/publicaciones">
            Ver publicaciones
          </Link>
        </div>
      </div>
    </div>
  );
}
