function EmptyState({ text }) {
  return (
    <div className="empty-state">
      <i className="bi bi-inbox fs-1 d-block mb-2" />
      {text}
    </div>
  );
}

export default EmptyState;
