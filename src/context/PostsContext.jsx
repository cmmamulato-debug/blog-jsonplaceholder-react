import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createPost as createPostRequest,
  deletePost as deletePostRequest,
  getPosts,
  updatePost as updatePostRequest,
} from "../api/postsApi.js";

/**
 * Estado global de las publicaciones.
 *
 * Nota sobre JSONPlaceholder: es una API de prueba con 100 publicaciones fijas
 * (ids 1–100). Sus endpoints POST/PUT/DELETE responden correctamente pero los
 * cambios NO se guardan en el servidor; además PUT solo acepta ids existentes
 * (PUT /posts/101 devuelve 404).
 *
 * Por eso la estrategia es:
 *   1. En las publicaciones que vienen de la API (id 1–100) se llama al
 *      endpoint real (POST/PUT/DELETE) y luego se refleja el resultado en el
 *      estado de React.
 *   2. Las publicaciones creadas desde la app se marcan con `isLocal` y viven
 *      en el estado: la API no las conoce, así que no tiene sentido llamar a
 *      PUT sobre un id que el servidor no reconoce.
 * Así las acciones se sienten reales y no se generan errores en consola.
 */
const PostsContext = createContext(null);

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPosts();
      setPosts(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.message || "No se pudieron cargar las publicaciones.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const addPost = useCallback(async ({ title, body, userId }) => {
    setSaving(true);
    try {
      // POST real a la API: responde 201 con la publicación creada.
      const response = await createPostRequest({ title, body, userId });

      const newPost = {
        // Date.now() como id local único para React (la API siempre responde 101).
        id: Date.now(),
        title,
        body,
        userId: Number(userId),
        isLocal: true,
      };

      setPosts((previous) => [newPost, ...previous]);
      return { ...response, ...newPost };
    } finally {
      setSaving(false);
    }
  }, []);

  const editPost = useCallback(
    async (postId, { title, body, userId }) => {
      setSaving(true);
      try {
        const target = posts.find((post) => post.id === postId);

        // Las publicaciones locales no existen en el servidor: solo se
        // actualiza el estado. Las demás sí pasan por PUT /posts/:id.
        if (target && !target.isLocal) {
          await updatePostRequest(postId, {
            id: postId,
            title,
            body,
            userId: Number(userId),
          });
        }

        setPosts((previous) =>
          previous.map((post) =>
            post.id === postId
              ? { ...post, title, body, userId: Number(userId) }
              : post
          )
        );
      } finally {
        setSaving(false);
      }
    },
    [posts]
  );

  const removePost = useCallback(async (postId) => {
    setSaving(true);
    try {
      // DELETE sí funciona con cualquier id en esta API (responde 200).
      await deletePostRequest(postId);
      setPosts((previous) => previous.filter((post) => post.id !== postId));
    } finally {
      setSaving(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      posts,
      loading,
      error,
      saving,
      reload: loadPosts,
      addPost,
      editPost,
      removePost,
    }),
    [posts, loading, error, saving, loadPosts, addPost, editPost, removePost]
  );

  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
}

export function usePosts() {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error("usePosts debe usarse dentro de <PostsProvider>.");
  }
  return context;
}
