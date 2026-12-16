import Task from './Task';

function TaskList({ tasks, onDelete, onEdit, onToggle }) {
  if (tasks.length === 0) {
    return (
      <p className="muted-text" style={{ marginTop: "16px" }}>
        No tasks yet. Add one above to get started.
      </p>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <Task
          key={task.id}
          title={task.title}
          completed={task.completed}
          onDelete={() => onDelete(task.id)}
          onEdit={newTitle => onEdit(task.id, newTitle)}
          onToggle={() => onToggle(task.id)}
        />
      ))}
    </div>
  );
}

export default TaskList;