import { useContext } from 'react';
import { TaskContext } from '../../context/TaskContext';
import { AuthContext } from '../../context/AuthContext';

function Dashboard() {
  const { tasks, loading, error } = useContext(TaskContext);
  const { user } = useContext(AuthContext) || {};

  if (!user) {
    return (
      <section className="card">
        <h2 className="card-title">Dashboard</h2>
        <p className="muted-text">Log in to view your task statistics.</p>
      </section>
    );
  }

  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;

  const progress = total
    ? Math.round((completed / total) * 100)
    : 0;

  if (loading) {
    return (
      <section className="card">
        <h2 className="card-title">{user.name}'s Dashboard</h2>
        <p className="muted-text">Loading dashboard...</p>
      </section>
    );
  }

  if (error && total === 0) {
    return (
      <section className="card">
        <h2 className="card-title">{user.name}'s Dashboard</h2>
        <p className="muted-text">Task statistics unavailable.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2 className="card-title">{user.name}'s Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Tasks</p>
          <strong>{total}</strong>
        </div>

        <div className="stat-card">
          <p>Completed</p>
          <strong>{completed}</strong>
        </div>

        <div className="stat-card">
          <p>Pending</p>
          <strong>{pending}</strong>
        </div>
      </div>

      <div className="progress-info">
        <span>Overall progress</span>
        <span>{progress}%</span>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-label="Task completion"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </section>
  );
}

export default Dashboard;