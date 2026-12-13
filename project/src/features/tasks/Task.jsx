function Task({ title, completed, onDelete, onEdit, onToggle }) {
  function edit() {
    const newTitle = prompt("Enter new task name:", title);

    if (newTitle && newTitle.trim()) {
      onEdit(newTitle.trim());
    }
  }

  return (
    <div>
      <input
        type="checkbox"
        checked={!!completed}
        onChange={onToggle}
      />

      <span style={{
        textDecoration: completed ? "line-through" : "none"
      }}>
        {title}
      </span>

      <button onClick={edit}>Edit</button>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

export default Task;