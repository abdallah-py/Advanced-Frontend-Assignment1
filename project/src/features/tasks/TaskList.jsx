import Task from './Task';

function TaskList({ tasks, onDelete, onEdit, onToggle }) {
  return (
    <div>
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