# Blog JSONPlaceholder · Proyecto final de Desarrollo Web

Aplicación web desarrollada en **React** que consume la API pública **JSONPlaceholder**, con navegación entre vistas mediante **React Router**, consumo de API con `fetch`, hooks (`useState`, `useEffect`, `useContext`, `useMemo`, `useCallback`) y CRUD de publicaciones con validación de formularios.

---

## 1. Requisitos de la consigna y dónde se cumplen

| Requisito de la actividad | Dónde está en el proyecto |
|---|---|
| Proyecto en React (Vite) | `package.json`, `vite.config.js` |
| React Router para navegación | `src/App.jsx`, `src/components/Navbar.jsx` |
| Vista **Inicio** con enlaces | `src/pages/Home.jsx` |
| Vista **Usuarios** — `GET /users` (nombre, correo, empresa) | `src/pages/Users.jsx`, `src/components/UserCard.jsx` |
| Vista **Publicaciones** — `GET /posts` + crear, editar, eliminar | `src/pages/Posts.jsx`, `src/components/PostForm.jsx` |
| Vista **Detalle por usuario** — publicaciones filtradas | `src/pages/UserDetail.jsx` (`GET /posts?userId=1`) |
| Consumo de API con fetch | `src/api/postsApi.js` |
| `useState` y `useEffect` | `src/hooks/useApiResource.js`, `src/context/PostsContext.jsx` |
| Formularios que no permiten campos vacíos | `src/components/PostForm.jsx` |
| Mensajes al crear / editar / eliminar / sin datos | `src/context/ToastContext.jsx`, `src/components/EmptyState.jsx` |
| Componentes organizados y reutilizables | `src/components/` (10 componentes) |

---

## 2. Rutas de la aplicación

| Ruta | Vista | Petición a la API |
|---|---|---|
| `/` | Inicio | — |
| `/usuarios` | Listado de usuarios | `GET /users` |
| `/usuarios/:userId` | Detalle por usuario | `GET /users/:id` + `GET /posts?userId=:id` |
| `/publicaciones` | Gestión de publicaciones | `GET /posts`, `POST /posts`, `PUT /posts/:id`, `DELETE /posts/:id` |
| `*` | Página 404 | — |

---

## 3. Cómo ejecutar el proyecto en tu computadora

Necesitas **Node.js 18 o superior** instalado.

Abre una terminal dentro de la carpeta del proyecto y ejecuta:

```bash
npm install
npm run dev
```

Luego abre la dirección que aparece en la terminal (normalmente `http://localhost:5173`).

### Otros comandos

```bash
npm run build     # genera la versión de producción en la carpeta dist/
npm run preview   # sirve localmente la versión de producción
```

---

## 4. Estructura del proyecto

```
blog-jsonplaceholder-react/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json              # reglas de rutas para Vercel (React Router)
├── public/
│   ├── favicon.svg
│   └── _redirects           # reglas de rutas para Netlify
└── src/
    ├── main.jsx             # punto de entrada (Router + Providers)
    ├── App.jsx              # definición de rutas
    ├── index.css            # sistema de diseño y estilos responsive
    ├── api/
    │   └── postsApi.js      # todas las peticiones fetch a la API
    ├── hooks/
    │   └── useApiResource.js # hook propio: carga, error y reintento
    ├── context/
    │   ├── PostsContext.jsx  # estado global de publicaciones (CRUD)
    │   └── ToastContext.jsx  # mensajes de confirmación
    ├── components/
    │   ├── Navbar.jsx
    │   ├── UserCard.jsx
    │   ├── PostCard.jsx
    │   ├── PostForm.jsx      # formulario reutilizable (crear y editar)
    │   ├── ConfirmDialog.jsx
    │   ├── EmptyState.jsx
    │   ├── ErrorMessage.jsx
    │   ├── Loader.jsx
    │   └── ToastList.jsx
    └── pages/
        ├── Home.jsx
        ├── Users.jsx
        ├── Posts.jsx
        ├── UserDetail.jsx
        └── NotFound.jsx
```

---

## 5. Nota importante sobre JSONPlaceholder

JSONPlaceholder es una API **de prueba**:

- Devuelve siempre los mismos 100 posts (ids 1–100) y 10 usuarios.
- `POST`, `PUT` y `DELETE` responden con éxito, **pero no guardan los cambios** en el servidor.
- `PUT /posts/101` (o cualquier id que no exista) responde **404**.

Por eso la aplicación:

1. Llama al endpoint real de la API en cada acción.
2. Refleja el resultado en el estado de React (Context) para que veas el cambio inmediatamente.
3. Marca las publicaciones creadas desde la app como locales, evitando pedirle a la API que edite un id que no conoce.

Esto mantiene la consola del navegador sin errores, tal como se pide en la actividad.

---

## 6. Publicar en producción (paso a paso)

### Opción A — Vercel (recomendada, más rápida)

1. Crea una cuenta en [vercel.com](https://vercel.com) e inicia sesión con GitHub.
2. Sube primero el proyecto a GitHub (paso 7).
3. En Vercel haz clic en **Add New → Project** y selecciona tu repositorio.
4. Vercel detecta Vite automáticamente. Verifica:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Clic en **Deploy**. En 1–2 minutos tendrás un enlace tipo `https://tu-proyecto.vercel.app`.
6. Abre ese enlace y prueba `/usuarios`, `/publicaciones` y `/usuarios/1`. El archivo `vercel.json` ya está configurado para que las rutas funcionen al recargar.

### Opción B — Netlify

1. Crea una cuenta en [netlify.com](https://netlify.com).
2. **Add new site → Import an existing project** y elige tu repositorio.
3. Configura:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Clic en **Deploy site**. El archivo `public/_redirects` ya resuelve las rutas del Router.

> ⚠️ Si publicas en **GitHub Pages**, las rutas internas pueden dar 404 al recargar porque no permite reescrituras. Para esta entrega usa Vercel o Netlify, que sí funcionan sin ajustes.

---

## 7. Subir el proyecto a GitHub (paso a paso)

```bash
# 1. Dentro de la carpeta del proyecto
git init
git add .
git commit -m "Proyecto final: app React con JSONPlaceholder"

# 2. Crea el repositorio vacío en github.com (botón New repository)
#    Nombre sugerido: blog-jsonplaceholder-react
#    NO marques "Add a README file"

# 3. Conecta y sube (cambia TU_USUARIO por tu usuario de GitHub)
git branch -M main
git remote add origin https://github.com/TU_USUARIO/blog-jsonplaceholder-react.git
git push -u origin main
```

El archivo `.gitignore` ya excluye `node_modules` y `dist`, así que el repositorio se sube limpio.

---

## 8. Antes de entregar en Moodle — lista de verificación

- [ ] La navegación funciona en las cuatro vistas (Inicio, Usuarios, Publicaciones, Detalle).
- [ ] `GET /users` muestra nombre, correo y empresa.
- [ ] El botón **Ver publicaciones** de cada usuario lleva a su detalle.
- [ ] Se puede crear una publicación y aparece arriba en la lista.
- [ ] Se puede editar una publicación y el título cambia.
- [ ] Se puede eliminar una publicación (con confirmación) y desaparece.
- [ ] El formulario no envía con campos vacíos (muestra los tres mensajes en rojo).
- [ ] Aparecen mensajes al crear, editar y eliminar.
- [ ] Aparece un mensaje amigable cuando no hay datos (busca algo que no exista).
- [ ] La consola del navegador (F12) no muestra errores.
- [ ] El enlace de producción y el del repositorio de GitHub abren correctamente.

---

## 9. Tecnologías utilizadas

- React 18
- Vite 5
- React Router 6
- Context API + hooks personalizados
- `fetch` con `async/await`
- CSS puro (responsive, sin frameworks)

---

**Autor:** _(escribe aquí tu nombre)_
**Curso:** Desarrollo Web · Proyecto final
