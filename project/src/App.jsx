import Header from './components/Header';
import TaskContainer from './features/tasks/TaskContainer';
import TaskProvider from './context/TaskProvider';
import AuthProvider from './context/AuthProvider';
import Dashboard from './features/dashboard/Dashboard';
import Auth from './features/auth/Auth';

function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <Header />
        <Auth />
        <Dashboard />
        <TaskContainer />
      </TaskProvider>
    </AuthProvider>
  );
}

export default App;