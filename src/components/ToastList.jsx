import { useToast } from "../context/ToastContext.jsx";

const ICONS = {
  success: "✓",
  error: "!",
  info: "i",
};

export default function ToastList() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.type}`}>
          <span className="toast__icon" aria-hidden="true">
            {ICONS[toast.type] ?? ICONS.info}
          </span>
          <p className="toast__message">{toast.message}</p>
          <button
            type="button"
            className="toast__close"
            onClick={() => removeToast(toast.id)}
            aria-label="Cerrar mensaje"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
