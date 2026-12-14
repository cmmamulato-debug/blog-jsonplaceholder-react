import { Link } from "react-router-dom";

const FEATURES = [
  {
    icon: "👥",
    title: "Usuarios",
    text: "Listado con nombre, correo y empresa desde GET /users, con acceso a sus publicaciones.",
    to: "/usuarios",
    cta: "Ver usuarios",
  },
  {
    icon: "📝",
    title: "Publicaciones",
    text: "Crear, editar y eliminar publicaciones desde GET /posts, con validación de campos vacíos.",
    to: "/publicaciones",
    cta: "Ver publicaciones",
  },
  {
    icon: "🔎",
    title: "Detalle por usuario",
    text: "Publicaciones filtradas por autor mediante GET /posts?userId=1 y mensaje si no hay datos.",
    to: "/usuarios/1",
    cta: "Ver un ejemplo",
  },
];

const STACK = [
  "React 18",
  "Vite",
  "React Router 6",
  "useState / useEffect",
  "Context API",
  "fetch + async/await",
  "CSS responsive",
];

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <span className="eyebrow">Proyecto final · Desarrollo Web</span>
        <h1 className="hero__title">
          Un blog que consume la API de{" "}
          <span className="hero__highlight">JSONPlaceholder</span>
        </h1>
        <p className="hero__subtitle">
          Aplicación en React con navegación entre vistas, consumo de API con{" "}
          <code>fetch</code>, hooks de estado y efectos, formularios validados y
          mensajes claros en cada acción.
        </p>

        <div className="hero__actions">
          <Link className="btn btn--primary btn--lg" to="/usuarios">
            Explorar usuarios
          </Link>
          <Link className="btn btn--outline btn--lg" to="/publicaciones">
            Gestionar publicaciones
          </Link>
        </div>

        <dl className="hero__stats">
          <div>
            <dt>Usuarios</dt>
            <dd>10</dd>
          </div>
          <div>
            <dt>Publicaciones</dt>
            <dd>100</dd>
          </div>
          <div>
            <dt>Vistas</dt>
            <dd>4</dd>
          </div>
          <div>
            <dt>Endpoints</dt>
            <dd>6</dd>
          </div>
        </dl>
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">¿Qué puedes hacer aquí?</h2>
          <p className="section__subtitle">
            Tres módulos conectados por React Router, sin recargar la página.
          </p>
        </div>

        <div className="grid grid--3">
          {FEATURES.map((feature) => (
            <article className="card feature-card" key={feature.title}>
              <span className="feature-card__icon" aria-hidden="true">
                {feature.icon}
              </span>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__text">{feature.text}</p>
              <Link className="link-arrow" to={feature.to}>
                {feature.cta} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="card about-card">
          <div>
            <h2 className="section__title">Cómo está construido</h2>
            <p className="about-card__text">
              El estado de las publicaciones vive en un <strong>Context</strong> que
              centraliza las peticiones de la API; así las vistas comparten los
              mismos datos y los cambios se reflejan al instante. Un hook propio
              (<code>useApiResource</code>) reutiliza la lógica de carga, error y
              reintento en cada vista.
            </p>
            <p className="about-card__text about-card__note">
              JSONPlaceholder es una API de prueba: responde a POST, PUT y DELETE,
              pero no guarda cambios en el servidor. Por eso la aplicación confirma
              la respuesta de la API y actualiza el estado local para que puedas ver
              el resultado en pantalla.
            </p>
          </div>
          <ul className="chip-list">
            {STACK.map((item) => (
              <li className="chip" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
