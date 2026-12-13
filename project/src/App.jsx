import Header from './components/Header';
import TaskContainer from './features/tasks/TaskContainer';
import TaskProvider from './context/TaskProvider';
import Dashboard from './features/dashboard/Dashboard';
import Auth from './features/auth/Auth';

function App() {
  return (
    <TaskProvider>
      <Header />
      <Auth />
      <Dashboard />
      <TaskContainer />
    </TaskProvider>
  );
}

export default App; 