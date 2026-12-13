import { useState, useContext } from 'react';
import { TaskContext } from '../../context/TaskContext';
import TaskList from './TaskList';

function TaskContainer() {
  const [title, setTitle] = useState("");

  const {
    tasks,
    addTask,
    deleteTask,
    editTask,
    toggleTask,
    loading,
    error,
    busy
  } = useContext(TaskContext);

  async function handleAdd() {
    if (!title.trim()) return;

    const success = await addTask(title.trim());

    if (success) setTitle("");
  }

  if (loading) return <p>Loading tasks...</p>;

  return (
    <div>
      {error && <p>Error: {error}</p>}

      <fieldset disabled={busy}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Enter task name"
        />

        <button onClick={handleAdd}>Add Task</button>

        <TaskList
          tasks={tasks}
          onDelete={deleteTask}
          onEdit={editTask}
          onToggle={toggleTask}
        />
      </fieldset>
    </div>
  );
}

export default TaskContainer;