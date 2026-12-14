export default function EmptyState({ icon = "📭", title, message, action }) {
  return (
    <div className="empty">
      <span className="empty__icon" aria-hidden="true">
        {icon}
      </span>
      <h3 className="empty__title">{title}</h3>
      <p className="empty__message">{message}</p>
      {action}
    </div>
  );
}
