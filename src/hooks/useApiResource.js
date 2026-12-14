import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Hook reutilizable para consumir una API con fetch.
 * Maneja los tres estados clásicos: cargando, error y datos,
 * y expone reload() para reintentar sin recargar el navegador.
 *
 * @param {Function} loadFn función que devuelve una promesa (ej. () => getUsers())
 * @param {Array} deps dependencias que vuelven a disparar la petición
 */
export function useApiResource(loadFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  // Guardamos la función en un ref para no recrear el efecto en cada render.
  const loadRef = useRef(loadFn);
  loadRef.current = loadFn;

  useEffect(() => {
    let isActive = true;

    setLoading(true);
    setError(null);

    loadRef
      .current()
      .then((result) => {
        if (isActive) setData(result);
      })
      .catch((err) => {
        if (isActive) {
          setError(err?.message || "Ocurrió un error inesperado al cargar los datos.");
        }
      })
      .finally(() => {
        if (isActive) setLoading(false);
      });

    // Evita actualizar el estado si el componente ya se desmontó.
    return () => {
      isActive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return { data, loading, error, reload };
}
