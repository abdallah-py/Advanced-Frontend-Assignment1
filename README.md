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

Backend: http://localhost:3000/api/tasks

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Retrieve tasks |
| POST | /api/tasks | Create a task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Limitations

Tasks are stored in server memory and reset when
the backend restarts.
