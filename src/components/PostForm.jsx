import { useEffect, useState } from "react";

/**
 * Formulario reutilizable para crear y editar publicaciones.
 * Valida que ningún campo quede vacío antes de enviar.
 */
export default function PostForm({
  initialValues = { title: "", body: "", userId: "" },
  users = [],
  onSubmit,
  onCancel,
  submitLabel = "Guardar publicación",
  saving = false,
  autoFocus = false,
}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Si cambia la publicación a editar, se refresca el formulario.
  useEffect(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialValues.title, initialValues.body, initialValues.userId]);

  function validate(current) {
    const nextErrors = {};

    if (!current.title.trim()) {
      nextErrors.title = "El título no puede estar vacío.";
    } else if (current.title.trim().length < 4) {
      nextErrors.title = "El título debe tener al menos 4 caracteres.";
    }

    if (!current.body.trim()) {
      nextErrors.body = "El contenido no puede estar vacío.";
    } else if (current.body.trim().length < 10) {
      nextErrors.body = "El contenido debe tener al menos 10 caracteres.";
    }

    if (!String(current.userId).trim()) {
      nextErrors.userId = "Debes seleccionar un autor.";
    }

    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    if (touched[name]) {
      setErrors(validate(nextValues));
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
    setErrors(validate(values));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ title: true, body: true, userId: true });

    if (Object.keys(nextErrors).length > 0) return;

    await onSubmit({
      title: values.title.trim(),
      body: values.body.trim(),
      userId: Number(values.userId),
    });
  }

  const titleLength = values.title.trim().length;
  const bodyLength = values.body.trim().length;

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="post-title">
          Título <span className="field__required">*</span>
        </label>
        <input
          id="post-title"
          name="title"
          type="text"
          className={errors.title ? "input input--error" : "input"}
          placeholder="Ej. Cómo aprendí React desde cero"
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "title-error" : undefined}
          autoFocus={autoFocus}
          maxLength={120}
        />
        <div className="field__footer">
          {errors.title ? (
            <span className="field__error" id="title-error">
              {errors.title}
            </span>
          ) : (
            <span className="field__hint">Mínimo 4 caracteres.</span>
          )}
          <span className="field__counter">{titleLength}/120</span>
        </div>
      </div>

      <div className="field">
        <label htmlFor="post-author">
          Autor <span className="field__required">*</span>
        </label>
        <select
          id="post-author"
          name="userId"
          className={errors.userId ? "input input--error" : "input"}
          value={values.userId}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.userId)}
          aria-describedby={errors.userId ? "author-error" : undefined}
        >
          <option value="">Selecciona un usuario…</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
        {errors.userId && (
          <span className="field__error" id="author-error">
            {errors.userId}
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor="post-body">
          Contenido <span className="field__required">*</span>
        </label>
        <textarea
          id="post-body"
          name="body"
          rows={5}
          className={errors.body ? "input input--error" : "input"}
          placeholder="Escribe aquí el contenido de la publicación…"
          value={values.body}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.body)}
          aria-describedby={errors.body ? "body-error" : undefined}
          maxLength={600}
        />
        <div className="field__footer">
          {errors.body ? (
            <span className="field__error" id="body-error">
              {errors.body}
            </span>
          ) : (
            <span className="field__hint">Mínimo 10 caracteres.</span>
          )}
          <span className="field__counter">{bodyLength}/600</span>
        </div>
      </div>

      <div className="post-form__actions">
        <button type="submit" className="btn btn--primary" disabled={saving}>
          {saving ? "Guardando…" : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            className="btn btn--ghost"
            onClick={onCancel}
            disabled={saving}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
