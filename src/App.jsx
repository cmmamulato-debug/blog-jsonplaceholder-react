import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ToastList from "./components/ToastList.jsx";
import Home from "./pages/Home.jsx";
import Users from "./pages/Users.jsx";
import Posts from "./pages/Posts.jsx";
import UserDetail from "./pages/UserDetail.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/usuarios" element={<Users />} />
          <Route path="/usuarios/:userId" element={<UserDetail />} />
          <Route path="/publicaciones" element={<Posts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>
          Proyecto final · React + React Router + JSONPlaceholder ·{" "}
          <Link to="/publicaciones">Publicaciones</Link> ·{" "}
          <Link to="/usuarios">Usuarios</Link>
        </p>
        <p className="app-footer__note">
          Datos obtenidos desde <span>jsonplaceholder.typicode.com</span>
        </p>
      </footer>

      <ToastList />
    </div>
  );
}
