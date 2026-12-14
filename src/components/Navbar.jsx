import { NavLink } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Inicio", end: true },
  { to: "/usuarios", label: "Usuarios" },
  { to: "/publicaciones", label: "Publicaciones" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <NavLink to="/" className="brand" aria-label="Ir al inicio">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path
                d="M5 4h9a4 4 0 0 1 4 4v12l-4-2.5L10 20V8H5z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand__text">
            Blog<span className="brand__accent">JSONPlaceholder</span>
          </span>
        </NavLink>

        <nav className="navbar__links" aria-label="Navegación principal">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link--active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
