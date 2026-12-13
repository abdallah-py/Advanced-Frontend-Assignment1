import { useState, useEffect } from 'react';

import {
  getTasks,
  createTask,
  updateTask,
  removeTask
} from '../../services/taskApi';

function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  async function addTask(title) {
    return performAction(async () => {
      const task = await createTask(title);
      setTasks(previous => [...previous, task]);
    });
  }

  async function deleteTask(id) {
    return performAction(async () => {
      await removeTask(id);

      setTasks(previous =>
        previous.filter(task => task.id !== id)
      );
    });
  }

  async function editTask(id, newTitle) {
    return performAction(async () => {
      const updated = await updateTask(id, {
        title: newTitle
      });

      setTasks(previous => previous.map(task =>
        task.id === id ? updated : task
      ));
    });
  }

  async function toggleTask(id) {
    return performAction(async () => {
      const task = tasks.find(t => t.id === id);

      const updated = await updateTask(id, {
        completed: !task.completed
      });

      setTasks(previous => previous.map(task =>
        task.id === id ? updated : task
      ));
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