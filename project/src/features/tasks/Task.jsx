function Task({ title, completed, onDelete, onEdit, onToggle }) {
  function edit() {
    const newTitle = prompt("Enter new task name:", title);

    if (newTitle && newTitle.trim()) {
      onEdit(newTitle.trim());
    }
  }

  return (
    <div className={`task-item ${completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={!!completed}
        onChange={onToggle}
      />

      <span className="task-title">{title}</span>

      <div className="task-actions">
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={edit}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger btn-sm"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Task;