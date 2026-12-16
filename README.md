# Task Manager

Task Manager is a single-page application that allows users to manage daily tasks, view task statistics, and use basic account and profile functionality.

The frontend is developed using React and Vite. The backend uses Node.js and Express.js to provide a REST API for task operations.

## Features

- Task creation, editing, completion and deletion
- Dashboard with task statistics
- Login and profile management
- Global state management using Context API
- REST API integration
- Asynchronous loading and error handling

## Technologies

- React
- Vite
- JavaScript
- CSS
- Node.js
- Express.js

## Architecture

The application uses feature-based architecture,
the Container/Presenter pattern, custom hooks,
Context API and a separate data access layer.

```mermaid
flowchart TD
    subgraph Root["1. Application Entry"]
        HTML["index.html & main.jsx"] --> App["App.jsx (Root Layout)"]
    end

    subgraph Context["2. Global State & Dependency Injection (src/context/)"]
        App --> AuthProv["AuthProvider.jsx"]
        App --> TaskProv["TaskProvider.jsx"]
        AuthProv -.->|provides| AuthCtx(("AuthContext.jsx"))
        TaskProv -.->|provides| TaskCtx(("TaskContext.jsx"))
    end

    subgraph Features["3. Feature Modules & Shared UI"]
        App --> Header["Header.jsx (Shared UI)"]

        subgraph AuthFeat["Feature: Auth (src/features/auth/)"]
            AuthUI["Auth.jsx (Login & Profile UI)"]
        end

        subgraph DashFeat["Feature: Dashboard (src/features/dashboard/)"]
            DashUI["Dashboard.jsx (Stats & Progress UI)"]
        end

        subgraph TaskFeat["Feature: Tasks - Container/Presenter (src/features/tasks/)"]
            TaskCont["TaskContainer.jsx (Container)"]
            TaskList["TaskList.jsx (List Presenter)"]
            TaskItem["Task.jsx (Item Presenter)"]
            TaskCont -->|props & callbacks| TaskList
            TaskList -->|props & callbacks| TaskItem
        end
    end

    AuthCtx -->|user, login, logout, updateProfile| AuthUI
    AuthCtx -->|user name| DashUI
    TaskCtx -->|tasks, loading, error| DashUI
    TaskCtx -->|tasks, CRUD methods, busy| TaskCont

    subgraph Hooks["4. Business Logic Layer (Custom Hooks)"]
        useAuth["useAuth.js (Session, busy, error, localStorage)"]
        useTasks["useTasks.js (CRUD state, loading, busy, error)"]
    end

    AuthProv -->|executes| useAuth
    TaskProv -->|executes| useTasks

    subgraph Services["5. Data Access Layer (src/services/)"]
        authApi["authApi.js (fetch /api/auth)"]
        taskApi["taskApi.js (fetch /api/tasks)"]
    end

    useAuth -->|calls| authApi
    useTasks -->|calls| taskApi

    subgraph Backend["6. Backend REST API (backend/)"]
        Server["server.js (Express Port 3000 + In-Memory Store)"]
    end

    authApi <-->|HTTP / JSON| Server
    taskApi <-->|HTTP / JSON| Server
```

## Installation

Install frontend dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
```

## Running the application

Start the backend from the backend directory:

```bash
node server.js
```

Start the frontend from the project root
in a separate terminal:

```bash
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:3000

- You can login with the preregistered credentials:
    - username: `student`
    - password: `123`

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user account |
| `POST` | `/api/auth/login` | Authenticate an existing user |
| `PATCH` | `/api/auth/profile/:id` | Update user name and email |
| `GET` | `/api/tasks?userId=:id` | Retrieve all tasks for a user |
| `POST` | `/api/tasks` | Create a new task for a user |
| `PATCH` | `/api/tasks/:id` | Update a task's title or completion status |
| `DELETE` | `/api/tasks/:id?userId=:id` | Delete a user's task |

## Limitations

Tasks are stored in server memory and reset when
the backend restarts.
