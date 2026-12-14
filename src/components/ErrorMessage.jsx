export default function ErrorMessage({
  message = "No fue posible cargar la información.",
  onRetry,
}) {
  return (
    <div className="alert alert--error" role="alert">
      <div>
        <strong>Ocurrió un problema</strong>
        <p>{message}</p>
      </div>
      {onRetry && (
        <button type="button" className="btn btn--ghost" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}
