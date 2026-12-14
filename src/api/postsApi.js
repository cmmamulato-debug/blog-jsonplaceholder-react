/**
 * Capa de acceso a la API pública JSONPlaceholder.
 * Centralizar aquí las peticiones evita repetir fetch() en cada componente.
 * Documentación: https://jsonplaceholder.typicode.com/
 */

const BASE_URL = "https://jsonplaceholder.typicode.com";

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    ...options,
  });

  if (!response.ok) {
    throw new Error(
      `No fue posible completar la solicitud (HTTP ${response.status}).`
    );
  }

  // DELETE responde 200 con un objeto vacío; el resto devuelve JSON.
  return response.json();
}

/* ---------------------------- Usuarios ---------------------------- */

export function getUsers() {
  return request("/users");
}

export function getUser(userId) {
  return request(`/users/${userId}`);
}

/* -------------------------- Publicaciones -------------------------- */

export function getPosts() {
  return request("/posts");
}

/** GET /posts?userId=1  -> publicaciones filtradas por usuario */
export function getPostsByUser(userId) {
  return request(`/posts?userId=${userId}`);
}

export function createPost(post) {
  return request("/posts", {
    method: "POST",
    body: JSON.stringify(post),
  });
}

export function updatePost(postId, post) {
  return request(`/posts/${postId}`, {
    method: "PUT",
    body: JSON.stringify(post),
  });
}

export function deletePost(postId) {
  return request(`/posts/${postId}`, { method: "DELETE" });
}
