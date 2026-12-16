import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import {
  getTasks,
  createTask,
  updateTask,
  removeTask
} from '../../services/taskApi';

function useTasks() {
  const { user } = useContext(AuthContext) || {};
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user?.id) {
      setTasks([]);
      setError(null);
      setLoading(false);
      return;
    }

    let ignore = false;

    async function loadTasks() {
      setLoading(true);
      setError(null);
      try {
        const data = await getTasks(user.id);
        if (!ignore) setTasks(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadTasks();

    return () => {
      ignore = true;
    };
  }, [user?.id]);

  async function addTask(title) {
    if (!user?.id) return false;
    return performAction(async () => {
      const task = await createTask(title, user.id);
      setTasks(previous => [...previous, task]);
    });
  }

  async function deleteTask(id) {
    if (!user?.id) return false;
    return performAction(async () => {
      await removeTask(id, user.id);
      setTasks(previous => previous.filter(task => task.id !== id));
    });
  }

  async function editTask(id, newTitle) {
    if (!user?.id) return false;
    return performAction(async () => {
      const updated = await updateTask(id, { title: newTitle }, user.id);
      setTasks(previous =>
        previous.map(task => (task.id === id ? updated : task))
      );
    });
  }

  async function toggleTask(id) {
    if (!user?.id) return false;
    const task = tasks.find(t => t.id === id);
    if (!task) return false;

    return performAction(async () => {
      const updated = await updateTask(
        id,
        { completed: !task.completed },
        user.id
      );
      setTasks(previous =>
        previous.map(t => (t.id === id ? updated : t))
      );
    });
  }

  async function performAction(action) {
    setBusy(true);
    setError(null);

    try {
      await action();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  return {
    tasks,
    addTask,
    deleteTask,
    editTask,
    toggleTask,
    loading,
    error,
    busy
  };
}

export default useTasks;