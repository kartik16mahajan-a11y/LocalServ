// Shown when a list has no items (the "empty" state of the UI).
function EmptyState({ icon, title, text }) {
  return (
    <div className="empty-state">
      {icon && <div className="empty-state-icon">{icon}</div>}
      {title && <div className="empty-state-title">{title}</div>}
      <div className="empty-state-text">{text}</div>
    </div>
  );
}

export default EmptyState;