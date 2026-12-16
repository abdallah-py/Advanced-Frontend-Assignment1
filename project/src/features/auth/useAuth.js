import { useState } from 'react';
import {
  loginUser,
  registerUser,
  updateUserProfile
} from '../../services/authApi';

const STORAGE_KEY = "task_manager_user";

function useAuth() {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  function saveSession(userData) {
    setUser(userData);
    if (userData) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  async function performAuthAction(action) {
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

  async function login(username, password) {
    return performAuthAction(async () => {
      const authenticatedUser = await loginUser({ username, password });
      saveSession(authenticatedUser);
    });
  }

  async function register(formData) {
    return performAuthAction(async () => {
      const createdUser = await registerUser(formData);
      saveSession(createdUser);
    });
  }

  async function updateProfile(updates) {
    if (!user) return false;
    return performAuthAction(async () => {
      const updatedUser = await updateUserProfile(user.id, updates);
      saveSession(updatedUser);
    });
  }

  function logout() {
    setError(null);
    saveSession(null);
  }

  return {
    user,
    busy,
    error,
    login,
    register,
    updateProfile,
    logout,
    clearError: () => setError(null)
  };
}

export default useAuth;