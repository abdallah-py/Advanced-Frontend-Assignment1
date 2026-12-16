import { useState, useContext } from 'react';
import { TaskContext } from '../../context/TaskContext';
import { AuthContext } from '../../context/AuthContext';
import TaskList from './TaskList';

function TaskContainer() {
  const [title, setTitle] = useState("");
  const { user } = useContext(AuthContext) || {};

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

  if (!user) {
    return (
      <section className="card">
        <h2 className="card-title">Tasks</h2>
        <p className="muted-text">Please log in above to view and manage your tasks.</p>
      </section>
    );
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;

    const success = await addTask(title.trim());

    if (success) setTitle("");
  }

  if (loading) {
    return (
      <section className="card">
        <h2 className="card-title">Tasks</h2>
        <p className="muted-text">Loading tasks...</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2 className="card-title">Tasks</h2>
      {error && <div className="error-banner">Error: {error}</div>}

      <fieldset disabled={busy} className="clean-fieldset">
        <form onSubmit={handleAdd} className="form-row">
          <input
            className="input-field input-grow"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter a new task..."
          />
          <button type="submit" className="btn btn-primary">
            Add Task
          </button>
        </form>

        <TaskList
          tasks={tasks}
          onDelete={deleteTask}
          onEdit={editTask}
          onToggle={toggleTask}
        />
      </fieldset>
    </section>
  );
}

export default TaskContainer;