import { TaskContext } from './TaskContext';
import useTasks from '../features/tasks/useTasks';

function TaskProvider({ children }) {
  const taskData = useTasks();

  return (
    <TaskContext.Provider value={taskData}>
      {children}
    </TaskContext.Provider>
  );
}

export default TaskProvider;